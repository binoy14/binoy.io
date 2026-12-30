import { handlePreviewMode } from '@sanity/sveltekit/preview';
import { handleQueryLoader, setServerClient } from '@sanity/sveltekit/query';
import { redirect } from '@sveltejs/kit';
import { sequence } from '@sveltejs/kit/hooks';
import { serverClient } from '#lib/sanityClient.server.js';

setServerClient(serverClient);

export const handle = sequence(
  handlePreviewMode({
    client: serverClient,
    preview: { redirect },
  }),
  handleQueryLoader(),
);
