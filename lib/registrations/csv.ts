// Quote every field; neutralize spreadsheet formulas and preserve numeric contact text.
export function csvCell(value: string, contact = false) {
  const safe = /^[\s\uFEFF]*[=+\-@]/u.test(value) || /^[\t\r\n]/u.test(value) || (contact && /^\s*\d/.test(value)) ? `'${value}` : value;
  return `"${safe.replace(/"/g, '""')}"`;
}
export const csvHeaders = ['開催回ID', '開催回名称', 'クラスID', 'クラス名称', '開催日時', '申込ID', '明細ID', '氏名', '連絡先', '備考', '申込状態', '申込日時', '取消日時'];
export function csvDocument(rows: string[][]) {
  return '\uFEFF' + [csvHeaders, ...rows].map(row => row.map((v, i) => csvCell(v, i === 8)).join(',')).join('\r\n') + '\r\n';
}
export function japanTimestamp(value: string) {
  if (!Number.isFinite(Date.parse(value))) throw new Error('invalid timestamp');
  return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Tokyo', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' }).format(new Date(value));
}
