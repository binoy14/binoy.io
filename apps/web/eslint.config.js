import customConfig from '@binoy/eslint-config';

export default [
  {
    ignores: [
      '**/dist',
      '.DS_Store',
      '**/node_modules',
      '**/build',
      '**/.svelte-kit',
      '**/.vercel',
      '**/package',
      '.env',
      '.env.*',
      '!.env.example',

      // Ignore files for PNPM, NPM and YARN
      'pnpm-lock.yaml',
      'package-lock.json',
      'yarn.lock',
    ],
  },
  ...customConfig,
  {
    files: ['src/lib/groq/sanity.types.ts'],
    rules: {
      // Sanity TypeGen emits an empty interface to support older clients.
      '@typescript-eslint/no-empty-object-type': 'off',
    },
  },
];
