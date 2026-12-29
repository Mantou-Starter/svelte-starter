import { mdsvex } from 'mdsvex';
import stylex from '@stylexjs/unplugin';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [stylex.vite(), mdsvex({ extensions: ['.md'] }), sveltekit()]
});
