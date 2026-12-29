# UI architecture

Use semantic HTML and Svelte 5 components. Keep accessibility behavior in reusable
primitives under `src/lib/components/ui` and product behavior in features or site components.

Define styles in TypeScript modules so the StyleX Vite plugin can compile them.
Compose static styles with `stylex.attrs` and spread the resulting attributes in Svelte.
See `src/lib/styles.ts` and the example below.

```svelte
<script lang="ts">
  import { ui } from '$lib/styles';
</script>

<main {...ui.page}>
  <h1 {...ui.heading}>Example</h1>
</main>
```

Keep document defaults in `src/routes/layout.css`. Run the Svelte autofixer for
changed components and use Impeccable to check meaningful UI changes.
