import index from './index.js'
import { fixupPluginRules } from '@eslint/compat'
import { type Config, defineConfig } from 'eslint/config'
import canonical from 'eslint-plugin-canonical'
// @ts-expect-error -- the package has no types
import importAlias from 'eslint-plugin-import-alias'
import { flatConfigs as importConfigs } from 'eslint-plugin-import-x'
import { importPlugin } from './plugins.js'

const { settings: importSettings } = importConfigs.typescript

const config: Config[] = defineConfig(
  index,
  {
    plugins: {
      canonical,
      'import': importPlugin,
      // Uses a context method that ESLint 10 removed
      'import-alias': fixupPluginRules(importAlias),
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
      'canonical/filename-match-exported': 'error',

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

      // https://github.com/steelsojka/eslint-import-alias
      'import-alias/import-alias': [
        'error',
        {
          relativeDepth: 1,
          aliases: [
            {
              alias: '@src',
              matcher: '^src',
            },
            {
              alias: '@fp',
              matcher: '^src/lib/fp',
            },
            {
              alias: '@public',
              matcher: '^public',
            },
          ],
        },
      ],

      // https://github.com/francoismassart/eslint-plugin-tailwindcss/tree/master/docs/rules
      'tailwindcss/classnames-order': 'error',
      'tailwindcss/enforces-negative-arbitrary-values': 'error',
      'tailwindcss/enforces-shorthand': 'error',
      'tailwindcss/no-contradicting-classname': 'error',
      'tailwindcss/no-custom-classname': 'error',
    },
  },
  {
    files: [
      // tests, stories, etc.
      './**/*.{stories,spec,test,testcases,css}.{js,jsx,ts,tsx}',
      // config files
      '**/*.config.{js,ts}',
      // fp-ts and fp-ts-std re-export facade
      './src/lib/fp/**/*.ts',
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
    },
  },
  {
    files: ['**/index.{js,jsx,ts,tsx}'],
    rules: {
      'import/prefer-default-export': 'off',
    },
  },
)

export default config
