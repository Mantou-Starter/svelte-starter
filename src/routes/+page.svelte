<script lang="ts">
  import { resolve } from '$app/paths';
  import { ui } from '$lib/styles';
  import type { PageProps } from './$types';

  let { data }: PageProps = $props();
</script>

<svelte:head>
  <title>Svelte Starter</title>
  <meta
    name="description"
    content="SvelteKit starter for Cloudflare Workers with StyleX and an intent-first AI agent workflow."
  />
</svelte:head>

<main {...ui.home}>
  <div {...ui.wrap}>
    {#each data.stack as item (item)}
      <span {...ui.badge}>
        {item}
      </span>
    {/each}
  </div>

  <div>
    <h1 {...ui.hero}>
      A small starter with strong project memory.
    </h1>
    <p {...ui.intro}>
      Async load by default, Remote Functions for typed client/server data, Svelte 5 runes,
      Cloudflare-native storage, and StyleX for UI.
    </p>
  </div>

  <div {...ui.wrap}>
    <a
      {...ui.primary}
      href={resolve('/examples')}
    >
      Remote function example
    </a>
    <a {...ui.link} href={resolve('/markdown')}>Markdown example</a>
    <a
      {...ui.link}
      href="https://svelte.dev/docs/kit/remote-functions"
    >
      Remote Functions docs
    </a>
  </div>
</main>
