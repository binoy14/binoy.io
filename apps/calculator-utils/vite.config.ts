import adapter from '@sveltejs/adapter-vercel';
import { sveltekit } from '@sveltejs/kit/vite';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { defineConfig } from 'vitest/config';
import Icons from 'unplugin-icons/vite';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  server: {
    port: 5174,
    strictPort: true,
  },
  plugins: [
    sveltekit({
      preprocess: vitePreprocess(),
      adapter: adapter(),
    }),
    tailwindcss(),
    Icons({
      compiler: 'svelte',
    }),
  ],
  test: {
    globals: true,
    include: ['src/**/*.{test,spec}.{js,ts}'],
  },
});
