import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
  PUBLIC_SANITY_PROJECT_ID: { public: true, static: true },
  PUBLIC_SANITY_DATASET: { public: true, static: true },
  PUBLIC_SANITY_STUDIO_URL: {
    public: true,
    static: true,
    schema: (value) => value || 'http://localhost:3333',
  },
  SANITY_READ_TOKEN: { schema: (value) => value },
});
