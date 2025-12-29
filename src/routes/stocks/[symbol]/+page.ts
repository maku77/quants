import type { PageLoad } from './$types';
import tickersData from '$lib/assets/tickers.json';

export const load: PageLoad = ({ params }) => {
	const ticker = tickersData.items.find((t) => t.code === params.symbol);

	// ファンダメンタル情報のサンプルデータ
	// 実際のAPIからデータを取得する場合はここで取得
	const fundamentals = {
		per: 15.2,
		pbr: 1.8,
		roe: 12.5,
		marketCap: '1,250億円',
		dividend: 3.2,
		dividendYield: 2.5
	};

	return {
		symbol: params.symbol,
		ticker,
		fundamentals
	};
};
