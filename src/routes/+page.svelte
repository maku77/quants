<script lang="ts">
	import tickersData from '$lib/assets/tickers.json';

	type Ticker = {
		code: string;
		name: string;
		size: string;
	};

	const tickers: Ticker[] = tickersData.items;

	let query = $state('');

	function normalizeCodeInput(value: string) {
		return value
			.replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0))
			.replace(/\D/g, '');
	}

	const normalized = $derived(normalizeCodeInput(query));
	const filtered = $derived(
		normalized ? tickers.filter((t) => t.code.includes(normalized)) : tickers
	);
</script>

<h1>銘柄検索</h1>

<label>
	銘柄コード
	<input autocomplete="off" inputmode="numeric" placeholder="例: 7203" bind:value={query} />
</label>

<p>{filtered.length}件 / {tickers.length}件</p>

<ul>
	{#each filtered as t (t.code)}
		<li>
			<a href="/stocks/{t.code}">{t.code} {t.name}</a>
		</li>
	{/each}
</ul>
