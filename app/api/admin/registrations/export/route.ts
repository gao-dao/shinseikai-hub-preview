import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/supabase/require-admin';
import { createClient } from '@/lib/supabase/server';
import { positive } from '@/lib/registrations/admin-browser';
import { loadRegistrationCsv } from '@/lib/registrations/csv-server';
export const dynamic = 'force-dynamic';
const headers = { 'Cache-Control': 'private, no-store, max-age=0', Vary: 'Cookie' };
export async function GET(request: NextRequest) {
  const auth = await requireAdmin();
  if (!auth.ok) return NextResponse.json({ error: '管理者権限が必要です。' }, { status: auth.status, headers });
  let group: number;
  try {
    const params = request.nextUrl.searchParams;
    if ([...params.keys()].some(key => key !== 'group') || params.getAll('group').length !== 1) throw new Error();
    group = positive(params.get('group') ?? '');
  } catch { return NextResponse.json({ error: '開催回の指定が不正です。' }, { status: 400, headers }); }
  try {
    const csv = await loadRegistrationCsv(await createClient(), group);
    return new NextResponse(csv, { headers: { ...headers, 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': `attachment; filename="registrations-group-${group}.csv"`, 'X-Content-Type-Options': 'nosniff' } });
  } catch { return NextResponse.json({ error: '完全なCSVを取得できませんでした。再取得してください。' }, { status: 503, headers }); }
}
