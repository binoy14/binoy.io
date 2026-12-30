<script lang="ts">
  import '../app.css';
  import { Footer } from '@binoy/ui';
  import Navigation from '#lib/Navigation.svelte';
  import { dev } from '$app/env';
  import { inject } from '@vercel/analytics';
  import { injectSpeedInsights } from '@vercel/speed-insights/sveltekit-next';
  import { PreviewMode } from '@sanity/sveltekit/preview';
  import { QueryLoader } from '@sanity/sveltekit/query';
  import { VisualEditing } from '@sanity/sveltekit/visual-editing';
  import { sanityClient } from '#lib/sanityClient.js';
  import type { NavLinks } from '#lib/navigationTypes.js';
  import type { LayoutProps } from './$types';

  let { children, data }: LayoutProps = $props();
  // svelte-ignore state_referenced_locally
  const { previewEnabled } = data;

  inject({ mode: dev ? 'development' : 'production' });
  injectSpeedInsights({});

  const links: NavLinks[] = [
    {
      text: 'Home',
      link: '/',
    },
    {
      text: 'Blogs',
      link: '/blogs',
    },
    {
      text: 'Contact',
      link: '/contact',
    },
  ];
</script>

<PreviewMode enabled={previewEnabled}>
  <VisualEditing enabled={previewEnabled}>
    <QueryLoader enabled={previewEnabled} client={sanityClient}>
      <div class="flex min-h-screen flex-col">
        <Navigation {links} title="Binoy Patel" />

        <main class="min-w-full flex-1">
          {@render children?.()}
        </main>

        <Footer />
      </div>
    </QueryLoader>
  </VisualEditing>
</PreviewMode>
