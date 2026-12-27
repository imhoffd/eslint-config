import index from './index.js'
import type { ESLint } from 'eslint'
import { type Config, defineConfig } from 'eslint/config'
import canonical from 'eslint-plugin-canonical'
import importX, { flatConfigs as importConfigs } from 'eslint-plugin-import-x'

const { settings: importSettings } = importConfigs.typescript

const config: Config[] = defineConfig(
  index,
  {
    plugins: {
      canonical,
      // eslint-plugin-import does not support ESLint 10. This fork is registered
      // as `import` to keep the rule names.
      import: importX as unknown as ESLint.Plugin,
    },
    settings: {
      ...importSettings,
      // Use the built-in resolver. The upstream config needs
      // eslint-import-resolver-typescript to be installed.
      'import-x/resolver': {
        node: { extensions: importSettings?.['import-x/extensions'] },
      },
    },
    rules: {
      // https://eslint.org/docs/rules/
      'no-shadow': 'off',

      // ./index.js
      '@typescript-eslint/explicit-module-boundary-types': [
        'error',
        { allowArgumentsExplicitlyTypedAsAny: true },
      ],

      // https://github.com/gajus/eslint-plugin-canonical
      // Accepts the exported name as it is (the plugin leaves a name alone if it
      // does not know the transform) or in kebab case
      'canonical/filename-match-exported': [
        'error',
        { transforms: ['none', 'kebab'] },
      ],

      // https://github.com/typescript-eslint/typescript-eslint/tree/master/packages/eslint-plugin/docs/rules
      '@typescript-eslint/array-type': 'error',
      '@typescript-eslint/consistent-indexed-object-style': 'error',
      '@typescript-eslint/consistent-type-assertions': 'error',
      '@typescript-eslint/consistent-type-imports': [
        'error',
        {
          prefer: 'type-imports',
          fixStyle: 'inline-type-imports',
        },
      ],
      '@typescript-eslint/consistent-type-exports': [
        'error',
        { fixMixedExportsWithInlineTypeSpecifier: true },
      ],
      '@typescript-eslint/prefer-for-of': 'error',
      '@typescript-eslint/prefer-optional-chain': 'error',
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
        },
      ],
      '@typescript-eslint/no-shadow': 'error',
      '@typescript-eslint/switch-exhaustiveness-check': 'error',

      // https://github.com/un-ts/eslint-plugin-import-x
      'import/first': 'error',
      'import/prefer-default-export': ['error', { target: 'any' }],
      'import/newline-after-import': 'error',
      'import/no-anonymous-default-export': [
        'error',
        {
          allowCallExpression: true,
          allowObject: true,
        },
      ],
      'import/no-duplicates': 'error',
      'import/no-mutable-exports': 'error',
    },
  },
  {
    // JavaScript files cannot have type annotations. With `files` instead,
    // ESLint would also pick up `.jsx` files in projects that don't lint them.
    ignores: ['**/*.{ts,tsx,mts,cts}'],
    rules: {
      '@typescript-eslint/explicit-module-boundary-types': 'off',
    },
  },
  {
    files: [
      // tests, stories, etc.
      './**/*.{stories,spec,test,testcases,css}.{js,jsx,ts,tsx}',
      // config files
      '**/*.config.{js,mjs,cjs,ts,mts,cts}',
    ],
    rules: {
      'canonical/filename-match-exported': 'off',
      'import/prefer-default-export': 'off',
    },
  },
  {
    files: [
      // test and spec files
      './**/*.{spec,test,testcases}.{js,jsx,ts,tsx}',
      // test fixtures
      './src/test/**/*',
    ],
    rules: {
      // disable the empty pattern rule because vitest and playwright
      // fixtures expect it to be used in test functions
      'no-empty-pattern': 'off',
      // `beforeEach` and similar functions often assign to top-level variables
      'unicorn/no-top-level-assignment-in-function': 'off',
    },
  },
  {
    files: ['**/index.{js,jsx,ts,tsx}'],
    rules: {
      'canonical/filename-match-exported': 'off',
      'import/prefer-default-export': 'off',
    },
  },
)

export default config
