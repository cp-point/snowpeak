import { dirname } from 'path';
import { fileURLToPath } from 'url';

import { FlatCompat } from '@eslint/eslintrc';
import js from '@eslint/js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
  recommendedConfig: js.configs.recommended,
});

const eslintConfig = [
  {
    ignores: ['*.{js,mjs,ts}'],
  },
  ...compat.extends(
    'eslint:recommended',
    'plugin:compat/recommended',
    'plugin:react/recommended',
    'plugin:react/jsx-runtime',
    'plugin:react-hooks/recommended',
    'plugin:jsx-a11y/strict',
    'plugin:import/typescript',
    'plugin:@typescript-eslint/strict-type-checked',
    'plugin:@typescript-eslint/stylistic-type-checked',
    'next/core-web-vitals',
    'next/typescript',
    'plugin:prettier/recommended',
  ),
  {
    files: ['src/**/*.{ts,tsx}'],
    languageOptions: {
      parserOptions: {
        project: './tsconfig.json',
      },
    },
    rules: {
      'func-style': ['warn', 'expression', { allowArrowFunctions: true }],
      'react/function-component-definition': [
        2,
        {
          namedComponents: ['arrow-function'],
          unnamedComponents: ['arrow-function'],
        },
      ],
      'react-hooks/exhaustive-deps': [
        'warn',
        {
          additionalHooks: '(useIsomorphicLayoutEffect)',
        },
      ],
    },
  },
  ...compat.extends('plugin:storybook/recommended'),
  {
    files: ['src/**/*.stories.tsx'],
  },
  {
    files: [
      '**/page.{ts,tsx}',
      '**/layout.{ts,tsx}',
      '**/error.{ts,tsx}',
      '**/loading.{ts,tsx}',
      '**/not-found.{ts,tsx}',
      '**/template.{ts,tsx}',
      '**/route.{ts,tsx}',
      '**/middleware.{ts,tsx}',
    ],
    rules: {
      // Next.js 파일 컨벤션 파일에서는 function declaration 허용
      'react/function-component-definition': [
        'error',
        {
          namedComponents: ['function-declaration', 'arrow-function'],
          unnamedComponents: ['arrow-function'],
        },
      ],
    },
  },
];

export default eslintConfig;
