---
name: Svelte
description: Coding standards for Svelte components
applyTo:
  - '**/*.svelte'
  - '**/*.svelte.ts'
---

このプロジェクトでは**Svelte 5**のRunes構文を必ず使用してください。古いリアクティブ構文（`$:`や`export let`）は使用禁止です。

## リアクティブ状態

```svelte
// ✅ 正しい
let count = $state(0);
let user = $state({ name: 'Alice' });

// ❌ 使用禁止
let count = 0;
export let count = 0;
```

## 派生値（Computed）

```svelte
// ✅ 正しい const doubled = $derived(count * 2); const fullName = $derived(`${user.firstName} ${user.lastName}`);
// ❌ 使用禁止 $: doubled = count * 2; $: fullName = `${user.firstName} ${user.lastName}`;
```

## エフェクト（副作用）

```svelte
// ✅ 正しい
$effect(() => {
  console.log('count changed:', count);
});

// ❌ 使用禁止
$: {
  console.log('count changed:', count);
}
$: console.log('count changed:', count);
```

## Props

```svelte
// ✅ 正しい
let { name, age = 0 }: { name: string; age?: number } = $props();

// ❌ 使用禁止
export let name: string;
export let age: number = 0;
```

## イベントハンドラ

```svelte
// ✅ 正しい
<button onclick={() => count++}>Click</button>
<button onclick={handleClick}>Click</button>

// ❌ 使用禁止
<button on:click={() => count++}>Click</button>
<button on:click={handleClick}>Click</button>
```

## バインディング

```svelte
// ✅ 正しい
<input bind:value={query} />
<input bind:checked={isActive} />
```

## TypeScript

- すべての `.svelte` ファイルで `<script lang="ts">` を使用
- 型定義を明示的に記述

## 参考

- [Svelte 5 Documentation](https://svelte.dev/docs/svelte/$state)
