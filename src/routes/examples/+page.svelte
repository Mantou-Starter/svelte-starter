<script lang="ts">
  import { ui } from '$lib/styles';
  import { createExampleItem, listExampleItems } from '$lib/data/examples.remote';
  import type { PageProps } from './$types';

  let { data }: PageProps = $props();
  let name = $state('');
  let busy = $state(false);

  const items = $derived(await listExampleItems());

  async function createItem() {
    const value = name.trim();
    if (!value || busy) return;

    busy = true;

    try {
      await createExampleItem({ name: value });
      name = '';
    } finally {
      busy = false;
    }
  }
</script>

<svelte:head>
  <title>Remote Functions Example · Svelte Starter</title>
</svelte:head>

<main {...ui.page}>
  <header>
    <p {...ui.small}>SvelteKit Remote Functions + D1 + Drizzle</p>
    <h1 {...ui.heading}>Example items</h1>
    <p {...ui.muted}>{data.description}</p>
  </header>

  <div {...ui.row}>
    <input
      {...ui.field}
      bind:value={name}
      aria-label="Item name"
      placeholder="Add an item"
      onkeydown={(event) => {
        if (event.key === 'Enter') void createItem();
      }}
    />
    <button
      {...ui.primary}
      disabled={busy || !name.trim()}
      onclick={createItem}
    >
      {busy ? 'Adding…' : 'Add'}
    </button>
  </div>

  {#if items.length}
    <ul {...ui.list}>
      {#each items as item (item.id)}
        <li {...ui.item}>
          <p>{item.name}</p>
          <p {...ui.small}>{item.id}</p>
        </li>
      {/each}
    </ul>
  {:else}
    <div {...ui.empty}>
      No items yet. Add the first one.
    </div>
  {/if}
</main>
