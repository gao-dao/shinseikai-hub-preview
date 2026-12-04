import { test } from 'node:test'
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { readFile } from 'node:fs/promises'
import { randomUUID } from 'node:crypto'
function docker(args, input = '', onOutput) {
  return new Promise((resolve, reject) => {
    const child = spawn('docker', args, { stdio: ['pipe','pipe','pipe'] }); let out = '', err = ''
    child.stdout.on('data', x => { out += x; onOutput?.(out) }); child.stderr.on('data', x => { err += x })
    child.on('error', reject); child.on('close', code => code === 0 ? resolve(out.trim()) : reject(Error(`Isolated Docker command failed (${code}): ${err}`)))
    child.stdin.on('error', () => {}); child.stdin.end(input)
  })
}
test('atomic occurrence editor in isolated local PostgreSQL', { skip: process.env.SHINSEIKAI_OCCURRENCE_DB_TEST !== '1', timeout: 120000 }, async t => {
  // No remote Engine, downloaded image, TCP, mounted repository or cloud credentials.
  const endpoint = await docker(['context','inspect','--format','{{.Endpoints.docker.Host}}'])
  assert.match(endpoint, /^unix:\/\//)
  if (process.env.DOCKER_HOST) assert.match(process.env.DOCKER_HOST, /^unix:\/\//)
  assert.equal(await docker(['context','show']), 'desktop-linux')
  assert.match(await docker(['info','--format','{{.OperatingSystem}}']), /Docker Desktop/)
  await docker(['image','inspect','--format','{{.Id}}','ghcr.io/supabase/postgres:17.11.0.004'])
  const container = `shinseikai-occurrence-${randomUUID().slice(0,12)}`; let started = false
  t.after(async () => { if (started) await docker(['stop','--time','1',container]) })
  await docker(['run','--pull=never','--rm','-d','--network','none','--read-only','--tmpfs','/tmp:rw,size=256m,mode=1777','--memory','512m','--user','postgres','--name',container,'--entrypoint','/bin/bash','ghcr.io/supabase/postgres:17.11.0.004','-ec','initdb -D /tmp/test-pg -A trust --no-locale --encoding=UTF8 >/dev/null; exec postgres -D /tmp/test-pg -k /tmp -c listen_addresses='])
  started = true
  let ready = false
  for (let i=0;i<40;i++) { try { await docker(['exec',container,'pg_isready','-h','/tmp','-U','postgres']); ready = true; break } catch { await new Promise(r => setTimeout(r,100)) } }
  assert.ok(ready)
  const sql = (text, output) => docker(['exec','-i',container,'psql','-X','-q','-v','ON_ERROR_STOP=1','-h','/tmp','-U','postgres','-d','postgres','-At'], text, output)
  await sql(`create role anon nologin; create role authenticated nologin; create role service_role nologin bypassrls;
    create schema auth; create table auth.users(id uuid primary key);
    create function auth.uid() returns uuid language sql stable as $$select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid$$;
    grant usage on schema auth to authenticated; grant execute on function auth.uid() to authenticated;`)
  for (const name of ['20260918_initial_baseline.sql','20261015_add_registration_management.sql','20261022_add_event_group_occurrence_details.sql','20261024_add_atomic_occurrence_editor.sql','20261025_add_occurrence_end_time_editing.sql','20261026_add_event_group_lifecycle.sql','20261027_open_new_occurrence_registration.sql']) await sql(await readFile(`supabase/migrations/${name}`,'utf8'))
  const admin='00000000-0000-4000-8000-000000000001', other='00000000-0000-4000-8000-000000000002'
  await sql(`insert into auth.users values ('${admin}'),('${other}'); insert into public.profiles values ('${admin}','admin'),('${other}','admin');`)
  const asAdmin = text => `set role authenticated; set request.jwt.claim.sub = '${admin}'; ${text}`
  const quote = value => `'${JSON.stringify(value).replaceAll("'", "''")}'::jsonb`
  const statement = (value, key) => `select public.admin_save_occurrence('${key}',${quote(value)});`
  const save = async (v,key=randomUUID()) => JSON.parse(await sql(asAdmin(statement(v,key))))
  const read = async id => JSON.parse(await sql(asAdmin(`select public.admin_get_occurrence_editor(${id});`)))
  const payload = () => ({ group_id:null, group:{title:'Synthetic occurrence',description:null,city:'Synthetic city',start_date:'2030-01-01',end_date:'2030-01-02'},classes:[{id:null,title:'A',date:'2030-01-01',start_time:'12:00',location:'Synthetic venue',type:'一般参加',capacity:10,registration_enabled:false},{id:null,title:'B',date:'2030-01-02',start_time:'14:00',location:'Synthetic venue',type:'稽古会',capacity:10,registration_enabled:false}],expected:null })
  const edit = async id => { const expected=await read(id);return {group_id:id,group:Object.fromEntries(Object.entries(expected.group).filter(([k])=>k!=='registration_open')),classes:expected.classes.map(row=>Object.fromEntries(Object.entries(row).filter(([k])=>k!=='end_time'))),expected} }
  const counts = () => sql('select json_build_array((select count(*) from public.event_groups),(select count(*) from public.schedules),(select count(*) from occurrence_private.save_requests));')
  // Exercise historical replacement BEFORE installing notes; all remaining cases use the final RPC.
  await t.test('replacing RPC preserves properties; replay of an older stopped creation does not reopen it',async()=>{
    const properties=()=>sql("select json_build_array(pg_get_userbyid(proowner),prosecdef,proconfig,proacl) from pg_proc where oid='public.admin_save_occurrence(uuid,jsonb)'::regprocedure;")
    const before=await properties()
    try {
      await sql(await readFile('supabase/migrations/20261025_add_occurrence_end_time_editing.sql','utf8'))
      const p=payload(),key=randomUUID(),r=await save(p,key);assert.equal((await read(r.group_id)).group.registration_open,false)
      await sql(await readFile('supabase/migrations/20261027_open_new_occurrence_registration.sql','utf8'));assert.equal(await properties(),before)
      const oldCount=await counts();assert.deepEqual(await save(p,key),r);assert.equal(await counts(),oldCount);assert.equal((await read(r.group_id)).group.registration_open,false)
    } finally { await sql(await readFile('supabase/migrations/20261027_open_new_occurrence_registration.sql','utf8')) }
  })
  const properties = () => sql("select json_build_array(pg_get_userbyid(proowner),prosecdef,proconfig,proacl) from pg_proc where oid='public.admin_save_occurrence(uuid,jsonb)'::regprocedure;")
  const oldGetter = () => sql("select json_build_array(pg_get_functiondef(oid),pg_get_userbyid(proowner),proacl) from pg_proc where oid='public.admin_get_occurrence_editor(bigint)'::regprocedure;")
  const previousProperties = await properties(), previousGetter = await oldGetter()
  const legacyInput = payload(), legacyKey = randomUUID(), legacyResult = await save(legacyInput, legacyKey)
  await sql(await readFile('supabase/migrations/20261106_add_occurrence_participation_notes.sql','utf8'))
  const readNotes = async id => JSON.parse(await sql(asAdmin(`select public.admin_get_occurrence_editor(${id},true);`)))
  const editNotes = async id => { const value=await edit(id);value.expected=await readNotes(id);value.group.participation_notes=value.expected.group.participation_notes;return value }
  const withNotes = notes => { const value=payload();value.group.participation_notes=notes;return value }

  await t.test('notes migration preserves RPC properties, legacy getter and pre-migration replay',async()=>{
    assert.equal(await properties(),previousProperties);assert.equal(await oldGetter(),previousGetter)
    const input=await editNotes(legacyResult.group_id);input.group.participation_notes='Later notes';await save(input)
    const before=await counts(), snapshot=await readNotes(legacyResult.group_id)
    assert.deepEqual(await save(legacyInput,legacyKey),legacyResult);assert.equal(await counts(),before)
    assert.deepEqual(await readNotes(legacyResult.group_id),snapshot)
    assert.equal(await sql("select has_function_privilege('authenticated','public.admin_get_occurrence_editor(bigint,boolean)','execute') and not has_function_privilege('anon','public.admin_get_occurrence_editor(bigint,boolean)','execute') and not has_function_privilege('service_role','public.admin_get_occurrence_editor(bigint,boolean)','execute');"),'t')
  })
  await t.test('notes round trip, null, bounds and explicit getter shapes',async()=>{
    const text=" 日本語の案内\n持ち物：道具 ' "+'😀', result=await save(withNotes(text))
    assert.equal((await readNotes(result.group_id)).group.participation_notes,text)
    const old=await read(result.group_id), extended=await readNotes(result.group_id)
    assert.equal(Object.hasOwn(old.group,'participation_notes'),false)
    assert.deepEqual(JSON.parse(await sql(asAdmin(`select public.admin_get_occurrence_editor(${result.group_id},false);`))),old)
    delete extended.group.participation_notes;assert.deepEqual(extended,old)
    for(const notes of ['😀'.repeat(3000),null]) { const input=await editNotes(result.group_id);input.group.participation_notes=notes;await save(input);assert.equal((await readNotes(result.group_id)).group.participation_notes,notes) }
    for(const notes of ['あ'.repeat(3001),123,{}]) { const before=await counts();await assert.rejects(save(withNotes(notes)),/invalid group fields/);assert.equal(await counts(),before) }
  })
  await t.test('legacy edit retains notes; new notes require an extended snapshot',async()=>{
    const result=await save(withNotes('Keep notes')), input=await edit(result.group_id)
    input.group.title='Legacy edit';await save(input);assert.equal((await readNotes(result.group_id)).group.participation_notes,'Keep notes')
    const invalid=await edit(result.group_id);invalid.group.participation_notes='Must not save'
    const before=await readNotes(result.group_id), beforeCounts=await counts()
    await assert.rejects(save(invalid),/participation notes snapshot required/)
    assert.deepEqual(await readNotes(result.group_id),before);assert.equal(await counts(),beforeCounts)
  })
  await t.test('notes same-key parallel creation and replay never duplicate or overwrite later edits',async()=>{
    const input=withNotes('Initial'),key=randomUUID(),before=JSON.parse(await counts())
    const results=await Promise.all([save(input,key),save(input,key)]);assert.deepEqual(results[0],results[1])
    const after=JSON.parse(await counts());assert.deepEqual(after,before.map((n,i)=>n+[1,2,1][i]))
    const editInput=await editNotes(results[0].group_id);editInput.group.participation_notes='Later';await save(editInput)
    const snapshot=await readNotes(results[0].group_id), stable=await counts()
    assert.deepEqual(await save(input,key),results[0]);assert.deepEqual(await readNotes(results[0].group_id),snapshot)
    const changed=structuredClone(input);changed.group.participation_notes='Different'
    await assert.rejects(save(changed,key),/save key conflicts/);assert.equal(await counts(),stable)
  })
  for(const legacy of [false,true]) await t.test(`notes change under parent lock: ${legacy?'legacy edit retains new notes':'stale extended snapshot conflicts'}`,async()=>{
    const result=await save(withNotes('Before')), writerInput=await editNotes(result.group_id)
    writerInput.group.participation_notes='Concurrent notes'
    const waitingInput=legacy?await edit(result.group_id):await editNotes(result.group_id)
    waitingInput.group.title='Waiting edit'
    const beforeCounts=JSON.parse(await counts())
    let locked;const signal=new Promise(resolve=>locked=resolve)
    const writer=sql(`begin;${asAdmin(`select id from public.event_groups where id=${result.group_id} for update;`)}select 'LOCKED';select pg_sleep(0.5);${statement(writerInput,randomUUID())}commit;`,out=>{if(out.includes('LOCKED'))locked()})
    await signal
    try {
      if(legacy) await save(waitingInput)
      else await assert.rejects(save(waitingInput),/occurrence changed/)
    } finally { await writer }
    const after=await readNotes(result.group_id), afterCounts=JSON.parse(await counts())
    assert.deepEqual(afterCounts,[beforeCounts[0],beforeCounts[1],beforeCounts[2]+(legacy?2:1)])
    assert.equal(after.group.participation_notes,'Concurrent notes');assert.equal(after.group.title,legacy?'Waiting edit':'Synthetic occurrence')
  })
  await t.test('late class failure rolls back notes, classes and request; identical key can retry',async()=>{
    const result=await save(withNotes('Original')),input=await editNotes(result.group_id),key=randomUUID()
    input.group.participation_notes='Must roll back';input.classes[0].title='Must roll back'
    input.classes.push({...payload().classes[0],title:'Synthetic notes failure'})
    const before=await readNotes(result.group_id),beforeCounts=await counts()
    await sql("create function public.synthetic_notes_failure() returns trigger language plpgsql as $$begin if new.title='Synthetic notes failure' then raise exception 'synthetic notes failure'; end if; return new; end$$; create trigger synthetic_notes_failure before insert on public.schedules for each row execute function public.synthetic_notes_failure();")
    try { await assert.rejects(save(input,key),/synthetic notes failure/);assert.deepEqual(await readNotes(result.group_id),before);assert.equal(await counts(),beforeCounts) }
    finally { await sql('drop trigger synthetic_notes_failure on public.schedules; drop function public.synthetic_notes_failure();') }
    await save(input,key);assert.equal((await readNotes(result.group_id)).group.participation_notes,'Must roll back')
  })
  await t.test('authenticated non-admin and unprivileged roles cannot use notes RPCs',async()=>{
    const member='00000000-0000-4000-8000-000000000003'
    await sql(`insert into auth.users values ('${member}');insert into public.profiles values ('${member}','member');`)
    for(const role of ['anon','service_role','authenticated']) {
      const prefix=`set role ${role};set request.jwt.claim.sub='${member}';`
      await assert.rejects(sql(`${prefix}select public.admin_get_occurrence_editor(${legacyResult.group_id},true);`),/permission denied|administrator access/)
      const before=await counts();await assert.rejects(sql(prefix+statement(withNotes('Forbidden'),randomUUID())),/permission denied|administrator access/);assert.equal(await counts(),before)
    }
  })
  await t.test('standard single/multiple creation starts group and class reception; explicit OFF is respected',async()=>{
    for(const count of [1,2]) {
      const p=payload();p.classes=p.classes.slice(0,count).map(row=>({...row,registration_enabled:true}));const r=await save(p),after=await read(r.group_id)
      assert.equal(after.group.registration_open,true);assert.ok(after.classes.every(row=>row.registration_enabled));
      assert.equal(await sql(`select is_cancelled or is_hidden from public.event_groups where id=${r.group_id};`),'f')
    }
    const p=payload();p.classes[0].registration_enabled=true;const r=await save(p),after=await read(r.group_id)
    assert.equal(after.group.registration_open,true);assert.deepEqual(after.classes.map(row=>row.registration_enabled),[true,false])
  })
  await t.test('stopped/cancelled/hidden groups and existing OFF classes stay unchanged when adding an ON class',async()=>{
    for(const state of ['stopped','cancelled','hidden','both']) {
      const r=await save(payload());
      await sql(`update public.event_groups set registration_open=false,is_cancelled=${state==='cancelled'||state==='both'},is_hidden=${state==='hidden'||state==='both'} where id=${r.group_id};`)
      const before=await sql(`select json_build_array(registration_open,is_cancelled,is_hidden,state_version) from public.event_groups where id=${r.group_id};`)
      const input=await edit(r.group_id);input.group.title='Edited without reopening';input.classes.push({...payload().classes[0],title:'New ON class',registration_enabled:true})
      await save(input);assert.equal(await sql(`select json_build_array(registration_open,is_cancelled,is_hidden,state_version) from public.event_groups where id=${r.group_id};`),before)
      const after=await read(r.group_id);assert.ok(after.classes.filter(row=>r.class_ids.includes(row.id)).every(row=>!row.registration_enabled));assert.equal(after.classes.find(row=>!r.class_ids.includes(row.id)).registration_enabled,true)
    }
  })
  await t.test('explicit end times create, preserve raw seconds, change and clear without altering reception', async()=>{
    const p=payload();p.classes[0].end_time='13:40';const result=await save(p)
    assert.equal((await read(result.group_id)).classes[0].end_time,'13:40')
    await sql(`update public.schedules set end_time='13:40:35',start_time='12:00:20' where id=${result.class_ids[0]};`)
    let v=await edit(result.group_id);v.group.title='Edited';await save(v)
    let after=await read(result.group_id);assert.equal(after.classes[0].end_time,'13:40:35');assert.equal(after.classes[0].start_time,'12:00:20');assert.equal(after.group.registration_open,true)
    v=await edit(result.group_id);v.classes[0].end_time='15:40';await save(v);assert.equal((await read(result.group_id)).classes[0].end_time,'15:40')
    v=await edit(result.group_id);v.classes[0].end_time=null;await save(v);assert.equal((await read(result.group_id)).classes[0].end_time,null)
  })
  await t.test('invalid end and reversed range roll back every class and save key',async()=>{
    for(const end of ['11:59','25:00','13:00:22',123]) {
      const p=payload();p.classes[1].end_time=end;const before=await counts();await assert.rejects(save(p));assert.equal(await counts(),before)
    }
    const result=await save(payload());await sql(`update public.schedules set end_time='13:00' where id=${result.class_ids[0]};`)
    const v=await edit(result.group_id),before=await read(result.group_id);v.classes[0].start_time='14:00';await assert.rejects(save(v));assert.deepEqual(await read(result.group_id),before)
  })
  await t.test('migration grants only authenticated RPC execute, not table access', async()=>{
    assert.equal(await sql("select has_function_privilege('anon','public.admin_save_occurrence(uuid,jsonb)','execute') or has_function_privilege('service_role','public.admin_save_occurrence(uuid,jsonb)','execute');"),'f')
    assert.equal(await sql("select has_table_privilege('authenticated','occurrence_private.save_requests','select');"),'f')
  })
  await t.test('non-read-committed transactions fail closed before writing',async()=>{
    const before=await counts();await assert.rejects(sql(`begin isolation level repeatable read;${asAdmin(statement(payload(),randomUUID()))}commit;`),/read committed transaction required/);assert.equal(await counts(),before)
  })
  await t.test('create all classes, NULL end times, capacity and group reception ON with explicit class OFF atomically',async()=>{
    const r=await save(payload()), s=await read(r.group_id);assert.equal(s.classes.length,2);assert.equal(s.group.registration_open,true);assert.ok(s.classes.every(row=>row.end_time===null&&row.capacity===10&&!row.registration_enabled))
  })
  await t.test('same-key same-body replay makes no duplicate rows; changed payload and actor conflict',async()=>{
    const key=randomUUID(), p=payload(), r=await save(p,key), before=await counts();assert.deepEqual(await save(p,key),r);assert.equal(await counts(),before)
    const changed=structuredClone(p);changed.group.title='Changed';await assert.rejects(save(changed,key),/save key conflicts/)
    await assert.rejects(sql(`set role authenticated; set request.jwt.claim.sub='${other}';${statement(p,key)}`),/save key conflicts/)
  })
  await t.test('parallel same-key creation returns one occurrence',async()=>{
    const key=randomUUID(), p=payload(), before=JSON.parse(await counts()), results=await Promise.all([save(p,key),save(p,key)])
    assert.deepEqual(results[0],results[1]);const after=JSON.parse(await counts());assert.equal(after[0],before[0]+1);assert.equal(after[1],before[1]+2)
  })
  await t.test('edit preserves end time, capacity, history, reception and unrelated/unassigned schedules',async()=>{
    const r=await save(payload()), unrelated=await save(payload());await sql(`update public.schedules set end_time='18:30',registration_enabled=true where id=${r.class_ids[0]}; update public.event_groups set registration_open=true where id=${r.group_id}; insert into public.schedules(title,date,location,type) values ('Unassigned','2030-01-01','Synthetic','稽古会');`)
    await sql(asAdmin(`select public.admin_create_registration(${r.group_id},'Synthetic','synthetic.invalid',null,array[${r.class_ids[0]}]::bigint[]); select public.admin_cancel_registration_item((select id from public.registration_items where event_group_id=${r.group_id} limit 1));`))
    const otherBefore=await read(unrelated.group_id), input=await edit(r.group_id);input.group.title='Edited';input.classes[0].title='Edited class';await save(input)
    const result=await read(r.group_id);assert.equal(result.group.registration_open,true);assert.equal(result.classes[0].end_time,'18:30');assert.equal(result.classes[0].capacity,10);assert.deepEqual(await read(unrelated.group_id),otherBefore)
    assert.equal(await sql(`select count(*) from public.registration_items where event_group_id=${r.group_id} and status='cancelled';`),'1')
    assert.equal(await sql("select count(*) from public.schedules where title='Unassigned' and event_group_id is null;"),'1')
  })
  for(const field of ['title','city','start_date','class','end_time','capacity','registration_open'])await t.test(`stale ${field} snapshot refuses all updates`,async()=>{
    const r=await save(payload()), input=await edit(r.group_id)
    const change={title:`update public.event_groups set title='Other' where id=${r.group_id}`,city:`update public.event_groups set city=null where id=${r.group_id}`,start_date:`update public.event_groups set start_date='2029-12-31' where id=${r.group_id}`,class:`update public.schedules set title='Other' where id=${r.class_ids[0]}`,end_time:`update public.schedules set end_time='20:00' where id=${r.class_ids[0]}`,capacity:`update public.schedules set capacity=11 where id=${r.class_ids[0]}`,registration_open:`update public.event_groups set registration_open=false where id=${r.group_id}`}[field]
    await sql(change+';');const before=await read(r.group_id);await assert.rejects(save(input),/occurrence changed/);assert.deepEqual(await read(r.group_id),before)
  })
  await t.test('omitting or substituting an existing class never deletes/reassigns it',async()=>{
    const r=await save(payload()), other=await save(payload()), input=await edit(r.group_id);input.classes.pop();await assert.rejects(save(input),/class membership/)
    input.classes[0].id=other.class_ids[0];await assert.rejects(save(input),/class membership/);assert.equal((await read(r.group_id)).classes.length,2)
  })
  await t.test('failure on second class rolls back parent, first class and request; same key can retry',async()=>{
    const p=payload(),key=randomUUID(),before=await counts();p.classes[1].title='Synthetic failure'
    await sql("create function public.synthetic_save_failure() returns trigger language plpgsql as $$begin if new.title='Synthetic failure' then raise exception 'synthetic failure'; end if; return new; end$$; create trigger synthetic_save_failure before insert on public.schedules for each row execute function public.synthetic_save_failure();")
    await assert.rejects(save(p,key),/synthetic failure/);assert.equal(await counts(),before);await sql('drop trigger synthetic_save_failure on public.schedules; drop function public.synthetic_save_failure();');await save(p,key)
  })
  await t.test('capacity below two active bookings refuses entire group edit',async()=>{
    const r=await save(payload());await sql(`update public.schedules set registration_enabled=true where id=${r.class_ids[0]};`)
    for(let i=0;i<2;i++)await sql(asAdmin(`select public.admin_create_registration(${r.group_id},'Synthetic','synthetic.invalid',null,array[${r.class_ids[0]}]::bigint[]);`))
    const input=await edit(r.group_id),before=await read(r.group_id);input.group.title='Must roll back';input.classes[0].capacity=1
    await assert.rejects(save(input),/capacity below/);assert.deepEqual(await read(r.group_id),before)
  })
  await t.test('concurrent public application is counted before capacity reduction',async()=>{
    const r=await save(payload());await sql(`update public.event_groups set registration_open=true where id=${r.group_id};update public.schedules set registration_enabled=true where id=${r.class_ids[0]};`)
    await sql(asAdmin(`select public.admin_create_registration(${r.group_id},'Synthetic','synthetic.invalid',null,array[${r.class_ids[0]}]::bigint[]);`))
    const input=await edit(r.group_id);input.group.title='Must roll back';input.classes[0].capacity=1
    let locked;const signal=new Promise(resolve=>locked=resolve)
    const writer=sql(`begin;select id from public.event_groups where id=${r.group_id} for update;select 'LOCKED';select pg_sleep(0.5);select public.submit_registration(${r.group_id},'Synthetic','synthetic.invalid',null,array[${r.class_ids[0]}]::bigint[]);commit;`,out=>{if(out.includes('LOCKED'))locked()})
    await signal;await assert.rejects(save(input),/capacity below/);await writer;assert.equal((await read(r.group_id)).classes[0].capacity,10)
    assert.equal(await sql(`select count(*) from public.registration_items where schedule_id=${r.class_ids[0]} and status='active';`),'2')
  })
  for(const role of ['anon','service_role','authenticated'])await t.test(`non-admin ${role} cannot read or save`,async()=>{
    await assert.rejects(sql(`set role ${role};${statement(payload(),randomUUID())}`),/permission denied|administrator access/)
    await assert.rejects(sql(`set role ${role};select public.admin_get_occurrence_editor(1);`),/permission denied|administrator access/)
  })
  await t.test('concurrent class edit is detected after waiting for row lock',async()=>{
    const r=await save(payload()),input=await edit(r.group_id);let locked;const signal=new Promise(resolve=>locked=resolve)
    const writer=sql(`begin;select id from public.schedules where id=${r.class_ids[0]} for update;select 'LOCKED';select pg_sleep(0.5);update public.schedules set title='Concurrent' where id=${r.class_ids[0]};commit;`,out=>{if(out.includes('LOCKED'))locked()})
    await signal;await assert.rejects(save(input),/occurrence changed/);await writer;assert.equal((await read(r.group_id)).classes[0].title,'Concurrent')
  })
  await t.test('limited ACL revoke preserves other grants, definitions and representative application operations',async()=>{
    // Reuse this throwaway database only; these SQL files are never sent to a linked project.
    for(const name of ['20261019_add_registration_idempotency.sql','20261102_add_registration_created_new.sql']) await sql(await readFile(`supabase/migrations/${name}`,'utf8'))
    const four='public.profiles, public.event_groups, public.schedules, public.videos'
    const six=four+', public.registrations, public.registration_items'
    // Reproduce the 42 direct grants observed in the cloud; no default privilege changes.
    await sql(`grant truncate,references,trigger on table ${four} to anon,authenticated;grant truncate,references,trigger on table ${six} to service_role;`)
    const extra=()=>sql(`select count(*) from pg_class c join pg_namespace n on n.oid=c.relnamespace cross join unnest(array['anon','authenticated','service_role']) r cross join unnest(array['TRUNCATE','REFERENCES','TRIGGER']) privilege where n.nspname='public' and c.relname in ('profiles','event_groups','schedules','videos','registrations','registration_items') and has_table_privilege(r,c.oid,privilege);`)
    const snapshot=()=>sql(`select jsonb_build_object(
      'tables',(select jsonb_agg(jsonb_build_array(c.oid,c.relname,c.relowner,c.relrowsecurity,c.relforcerowsecurity) order by c.oid) from pg_class c join pg_namespace n on n.oid=c.relnamespace where n.nspname in ('public','occurrence_private','registration_private') and c.relkind in ('r','S')),
      'grants',(select jsonb_agg(jsonb_build_array(c.oid,a.grantee,a.grantor,a.privilege_type,a.is_grantable) order by c.oid,a.grantee,a.grantor,a.privilege_type) from pg_class c join pg_namespace n on n.oid=c.relnamespace cross join lateral aclexplode(c.relacl) a where n.nspname in ('public','occurrence_private','registration_private') and not(n.nspname='public' and c.relname in ('profiles','event_groups','schedules','videos','registrations','registration_items') and a.grantee in(select oid from pg_roles where rolname in ('anon','authenticated','service_role')) and a.privilege_type in ('TRUNCATE','REFERENCES','TRIGGER'))),
      'functions',(select jsonb_agg(jsonb_build_array(p.oid,pg_get_functiondef(p.oid),p.proowner,p.proacl,p.proconfig) order by p.oid) from pg_proc p join pg_namespace n on n.oid=p.pronamespace where n.nspname in ('public','occurrence_private','registration_private') and p.prokind='f'),
      'policies',(select jsonb_agg(to_jsonb(p) order by p.oid) from pg_policy p),
      'constraints',(select jsonb_agg(jsonb_build_array(c.oid,pg_get_constraintdef(c.oid),c.convalidated) order by c.oid) from pg_constraint c join pg_namespace n on n.oid=c.connamespace where n.nspname in ('public','occurrence_private','registration_private')),
      'triggers',(select jsonb_agg(jsonb_build_array(t.oid,pg_get_triggerdef(t.oid),t.tgenabled) order by t.oid) from pg_trigger t join pg_class c on c.oid=t.tgrelid join pg_namespace n on n.oid=c.relnamespace where n.nspname in ('public','occurrence_private','registration_private')),
      'default_acl',(select jsonb_agg(to_jsonb(d) order by d.oid) from pg_default_acl d),
      'schemas',(select jsonb_agg(jsonb_build_array(oid,nspowner,nspacl) order by oid) from pg_namespace where nspname in ('public','occurrence_private','registration_private')));`)
    const exercise=async()=>{
      const input=withNotes('ACL synthetic notes');input.classes=input.classes.map(c=>({...c,registration_enabled:true}))
      const result=await save(input), key=randomUUID()
      const call=`select public.submit_registration_idempotent('${key}',${result.group_id},'Synthetic ACL','synthetic.invalid',null,array[${result.class_ids[0]}]::bigint[]);`
      const registered=JSON.parse(await sql('set role service_role;'+call));assert.equal(registered.success,true);assert.equal(registered.created_new,true)
      const replay=JSON.parse(await sql('set role service_role;'+call));assert.equal(replay.success,true);assert.equal(replay.created_new,false)
      await sql(asAdmin(`select public.admin_create_registration(${result.group_id},'Synthetic proxy','synthetic.invalid',null,array[${result.class_ids[1]}]::bigint[]);`))
      const item=await sql(`select id from public.registration_items where event_group_id=${result.group_id} and schedule_id=${result.class_ids[0]};`)
      await sql(asAdmin(`select public.admin_cancel_registration_item(${item});`));assert.equal(await sql(`select status from public.registration_items where id=${item};`),'cancelled')
      const editing=await editNotes(result.group_id);editing.group.participation_notes='ACL edited notes';await save(editing)
      assert.equal((await readNotes(result.group_id)).group.participation_notes,'ACL edited notes')
      assert.equal(await sql(`set role anon;select count(*) from public.event_groups where id=${result.group_id};`),'1')
      assert.equal(await sql(`set role anon;select count(*) from public.schedules where event_group_id=${result.group_id};`),'2')
      assert.equal(await sql(asAdmin(`select count(*) from public.profiles where id='${admin}';`)),'1')
      const video=await sql(asAdmin("insert into public.videos(title,url) values ('Synthetic ACL','https://example.invalid/acl') returning id;"))
      await sql(asAdmin(`update public.videos set title='Synthetic updated' where id=${video};delete from public.videos where id=${video};`))
    }
    assert.equal(await extra(),'42');await exercise()
    const before=await snapshot()
    await sql(`begin;set local lock_timeout='5s';set local statement_timeout='30s';revoke truncate,references,trigger on table ${four} from anon,authenticated restrict;revoke truncate,references,trigger on table ${six} from service_role restrict;commit;`)
    assert.equal(await extra(),'0');assert.equal(await snapshot(),before)
    await exercise()
    assert.equal(await extra(),'0');assert.equal(await snapshot(),before)
  })
  t.diagnostic('Only this isolated container was used; t.after stops it and --rm removes it.')
})
