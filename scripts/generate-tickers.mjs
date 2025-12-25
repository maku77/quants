import { writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as XLSX from 'xlsx';

const JPX_HOST = 'https://www.jpx.co.jp';
const TSE_LISTING_XLS_URL = `${JPX_HOST}/markets/statistics-equities/misc/tvdivq0000001vg2-att/data_j.xls`;

function parseAsOfYYYYMMDD(value) {
	const m = String(value).match(/^(\d{4})(\d{2})(\d{2})$/);
	if (!m) return undefined;
	return `${m[1]}-${m[2]}-${m[3]}`;
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const outputPath = path.join(projectRoot, 'src', 'lib', 'assets', 'tickers.json');

const xlsBuf = Buffer.from(await fetch(TSE_LISTING_XLS_URL).then((r) => r.arrayBuffer()));
const wb = XLSX.read(xlsBuf);
const ws = wb.Sheets[wb.SheetNames[0]];

/** @type {Array<Record<string, string>>} */
const rows = XLSX.utils.sheet_to_json(ws, { raw: false, defval: '' });

const asOf = parseAsOfYYYYMMDD(rows?.[0]?.['日付']);

const primeDomestic = rows.filter((r) => r['市場・商品区分'] === 'プライム（内国株式）');
const topix100 = primeDomestic.filter((r) =>
	/^(TOPIX Core30|TOPIX Large70)$/.test(String(r['規模区分']))
);

topix100.sort((a, b) => {
	const aSize = String(a['規模区分']);
	const bSize = String(b['規模区分']);
	const aKey = aSize === 'TOPIX Core30' ? 0 : 1;
	const bKey = bSize === 'TOPIX Core30' ? 0 : 1;
	if (aKey !== bKey) return aKey - bKey;
	return String(a['コード']).localeCompare(String(b['コード']), 'ja');
});

const items = topix100.slice(0, 100).map((r) => ({
	code: String(r['コード']).padStart(4, '0'),
	name: String(r['銘柄名']),
	size: String(r['規模区分'])
}));

if (items.length < 100) {
	throw new Error(`Failed to build 100 tickers (got ${items.length})`);
}

await writeFile(
	outputPath,
	JSON.stringify(
		{
			asOf,
			source: TSE_LISTING_XLS_URL,
			note: 'TOPIX 100 (TOPIX Core30 + TOPIX Large70) from TSE listing data',
			items
		},
		null,
		2
	) + '\n',
	'utf8'
);

console.log(`Wrote ${items.length} tickers to ${outputPath}`);
console.log(`source: ${TSE_LISTING_XLS_URL}`);
if (asOf) console.log(`asOf: ${asOf}`);
