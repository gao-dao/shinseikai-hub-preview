import 'server-only';
import { createClient } from '@/lib/supabase/server';
import { csvDocument, japanTimestamp } from './csv';
type DB = Awaited<ReturnType<typeof createClient>>;
type ExportItem = { id: number; registration_id: number; event_group_id: number; schedule_id: number; status: string; created_at: string; cancelled_at: string | null; registration: { id: number; event_group_id: number; name: string; contact: string; notes: string | null } | null; schedule: { id: number; event_group_id: number; title: string; date: string; start_time: string | null } | null };
const batch = 500, limit = 100000;
export async function loadRegistrationCsv(db: DB, groupId: number) {
  const group = await db.from('event_groups').select('id,title').eq('id', groupId).maybeSingle();
  if (group.error || !group.data || group.data.id !== groupId) throw new Error('group unavailable');
  const seen = new Set<number>(), rows: string[][] = [];
  let expected: number | undefined;
  for (let offset = 0;; offset += batch) {
    if (offset >= limit) throw new Error('read limit');
    const result = await db.from('registration_items').select('id,registration_id,event_group_id,schedule_id,status,created_at,cancelled_at,registration:registrations!registration_items_registration_group_fkey(id,event_group_id,name,contact,notes),schedule:schedules!registration_items_schedule_group_fkey(id,event_group_id,title,date,start_time)', { count: 'exact' }).eq('event_group_id', groupId).order('id').range(offset, offset + batch - 1);
    const { data, count, error } = result;
    if (error || !data || count === null || !Number.isSafeInteger(count) || count < 0 || count > limit || (expected !== undefined && count !== expected) || data.length !== Math.min(batch, Math.max(0, count - offset))) throw new Error('incomplete read');
    expected = count;
    for (const item of data as unknown as ExportItem[]) {
      const p = item.registration, s = item.schedule;
      if (!Number.isSafeInteger(item.id) || item.id <= 0 || seen.has(item.id) || item.event_group_id !== groupId || !p || !s || p.id !== item.registration_id || s.id !== item.schedule_id || p.event_group_id !== groupId || s.event_group_id !== groupId || !['active', 'cancelled'].includes(item.status) || (item.status === 'cancelled') !== (item.cancelled_at !== null)) throw new Error('invalid relation');
      seen.add(item.id);
      rows.push([String(groupId), group.data.title, String(s.id), s.title, `${s.date}${s.start_time ? ` ${s.start_time}` : ''}`, String(p.id), String(item.id), p.name, p.contact, p.notes ?? '', item.status === 'active' ? '有効' : '取消済み', japanTimestamp(item.created_at), item.cancelled_at ? japanTimestamp(item.cancelled_at) : '']);
    }
    if (seen.size === count) break;
  }
  return csvDocument(rows);
}
