import { writeFile, mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const outPath = resolve(__dirname, '../data/latest.json');

const API_URL = 'https://www.glo.or.th/api/lottery/getLatestLottery';

function sortAsc(list = []) {
  return [...list]
    .map((x) => (typeof x === 'string' ? x : x.value))
    .filter(Boolean)
    .sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));
}

async function main() {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: '{}'
  });

  if (!res.ok) {
    throw new Error(`GLO API HTTP ${res.status}`);
  }

  const json = await res.json();
  if (!json?.status || !json?.response?.data) {
    throw new Error('Unexpected GLO API payload');
  }

  const r = json.response;
  const d = r.data;

  const payload = {
    date: r.date,
    displayDate: r.displayDate || '',
    updatedAt: new Date().toISOString(),
    source: 'สำนักงานสลากกินแบ่งรัฐบาล (glo.or.th)',
    prizes: {
      first: sortAsc(d.first?.number),
      near1: sortAsc(d.near1?.number),
      last3f: sortAsc(d.last3f?.number),
      last3b: sortAsc(d.last3b?.number),
      last2: sortAsc(d.last2?.number),
      second: sortAsc(d.second?.number),
      third: sortAsc(d.third?.number),
      fourth: sortAsc(d.fourth?.number),
      fifth: sortAsc(d.fifth?.number)
    }
  };

  await mkdir(dirname(outPath), { recursive: true });
  await writeFile(outPath, JSON.stringify(payload, null, 2) + '\n', 'utf8');
  console.log(`Updated ${outPath} for draw ${payload.date}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
