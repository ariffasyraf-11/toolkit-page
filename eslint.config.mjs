import tseslint from 'typescript-eslint';
export default [
  { ignores: ['dist/**', '.astro/**'] },
  ...tseslint.configs.recommended,
  { files: ['**/*.ts', '**/*.tsx'] },
];
