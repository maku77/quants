<script lang="ts">
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<svelte:head>
	<title
		>{data.ticker ? `${data.ticker.code} ${data.ticker.name}` : data.symbol} - 銘柄詳細(ダミー)</title
	>
</svelte:head>

<main>
	<p><a href="/">← トップページに戻る</a></p>

	{#if data.ticker}
		<h1>{data.ticker.code} {data.ticker.name}</h1>
		<p>注意: これはフェイクデータです。</p>
		<p class="size-badge">{data.ticker.size}</p>

		<section>
			<h2>ファンダメンタル情報</h2>
			<dl>
				<dt>PER (株価収益率)</dt>
				<dd>{data.fundamentals.per}倍</dd>

				<dt>PBR (株価純資産倍率)</dt>
				<dd>{data.fundamentals.pbr}倍</dd>

				<dt>ROE (自己資本利益率)</dt>
				<dd>{data.fundamentals.roe}%</dd>

				<dt>時価総額</dt>
				<dd>{data.fundamentals.marketCap}</dd>

				<dt>配当金</dt>
				<dd>{data.fundamentals.dividend}円</dd>

				<dt>配当利回り</dt>
				<dd>{data.fundamentals.dividendYield}%</dd>
			</dl>
		</section>
	{:else}
		<h1>銘柄が見つかりません</h1>
		<p>銘柄コード: {data.symbol}</p>
	{/if}
</main>

<style>
	main {
		max-width: 800px;
		margin: 0 auto;
		padding: 2rem;
	}

	.size-badge {
		display: inline-block;
		padding: 0.25rem 0.75rem;
		background: #e0e0e0;
		border-radius: 4px;
		font-size: 0.875rem;
		color: #333;
	}

	section {
		margin-top: 2rem;
		padding: 1.5rem;
		background: #f9f9f9;
		border-radius: 8px;
	}

	h2 {
		margin-top: 0;
		margin-bottom: 1rem;
		font-size: 1.25rem;
	}

	dl {
		display: grid;
		grid-template-columns: auto 1fr;
		gap: 0.75rem 1.5rem;
		margin: 0;
	}

	dt {
		font-weight: 600;
		color: #555;
	}

	dd {
		margin: 0;
		font-size: 1.125rem;
		color: #000;
	}

	a {
		color: #0066cc;
		text-decoration: none;
	}

	a:hover {
		text-decoration: underline;
	}
</style>
