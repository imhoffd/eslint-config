import eslint from '@eslint/js'
import { type Config, defineConfig } from 'eslint/config'
import tseslint from 'typescript-eslint'
import prettier from 'eslint-plugin-prettier/recommended'
import unicorn from 'eslint-plugin-unicorn'
import perfectionist from 'eslint-plugin-perfectionist'

const config: Config[] = defineConfig(
  eslint.configs.recommended,
  tseslint.configs.strictTypeChecked,
  prettier,
  unicorn.configs.recommended,
  {
    plugins: {
      perfectionist,
    },
    rules: {
      // https://eslint.org/docs/rules/
      'curly': ['error', 'all'],
      'no-constant-condition': 'off',
      'no-fallthrough': 'off',
      // The defaults allow functions in blocks since ESLint 9
      'no-inner-declarations': [
        'error',
        'functions',
        { blockScopedFunctions: 'disallow' },
      ],
      'sort-imports': 'off',

      // https://github.com/typescript-eslint/typescript-eslint/tree/master/packages/eslint-plugin/docs/rules
      '@typescript-eslint/explicit-module-boundary-types': [
        'warn',
        { allowArgumentsExplicitlyTypedAsAny: true },
      ],
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-this-alias': 'off',
      // '@typescript-eslint/no-unnecessary-condition': [
      //   'error',
      //   { allowConstantLoopConditions: true },
      // ],
      // Disabled until they add an option to ignore it in `switch` statements
      '@typescript-eslint/no-unnecessary-condition': 'off',
      '@typescript-eslint/no-unnecessary-type-parameters': 'off',
      '@typescript-eslint/require-await': 'off',
      '@typescript-eslint/triple-slash-reference': 'off',
      '@typescript-eslint/unbound-method': 'off',
      '@typescript-eslint/no-deprecated': 'warn',
      '@typescript-eslint/no-invalid-void-type': 'off',
      '@typescript-eslint/no-namespace': 'off',
      '@typescript-eslint/no-empty-object-type': [
        'error',
        { allowInterfaces: 'with-single-extends' },
      ],

      // https://github.com/sindresorhus/eslint-plugin-unicorn/tree/main/docs/rules
      'unicorn/catch-error-name': 'off',
      'unicorn/consistent-function-scoping': 'off',
      'unicorn/filename-case': 'off',
      'unicorn/no-array-callback-reference': 'off',
      'unicorn/no-array-reduce': 'off',
      'unicorn/no-asterisk-prefix-in-documentation-comments': 'off',
      'unicorn/no-document-cookie': 'off',
      'unicorn/no-lonely-if': 'off',
      'unicorn/no-negated-condition': 'off',
      'unicorn/no-nested-ternary': 'off',
      'unicorn/no-null': 'off',
      'unicorn/no-process-exit': 'off',
      'unicorn/no-typeof-undefined': 'off',
      'unicorn/no-useless-undefined': 'off',
      'unicorn/prefer-code-point': 'off',
      'unicorn/prefer-event-target': 'off',
      'unicorn/prefer-export-from': 'off',
      'unicorn/prefer-global-this': 'off',
      'unicorn/prefer-spread': 'off',
      'unicorn/prefer-string-replace-all': 'off',
      'unicorn/prefer-top-level-await': 'off',
      'unicorn/single-line-block-comment-style': 'off',
      'unicorn/name-replacements': 'off',

      // https://github.com/azat-io/eslint-plugin-perfectionist
      'perfectionist/sort-imports': [
        'error',
        {
          internalPattern: ['^~/.*', '^@src/.*'],
          groups: [
            'type-import',
            ['value-builtin', 'value-external'],
            'fp-type',
            'fp',
            'public',
            'type-internal',
            'value-internal',
            ['type-parent', 'type-sibling', 'type-index'],
            ['value-parent', 'value-sibling', 'value-index'],
            ['import-equals', 'unknown'],
          ],
          customGroups: [
            // keep `import x = require('x')` after all other imports
            { groupName: 'import-equals', modifiers: ['ts-equals', 'value'] },
            {
              groupName: 'fp-type',
              elementNamePattern: '^@fp/.*',
              modifiers: ['type'],
            },
            {
              groupName: 'fp',
              elementNamePattern: '^@fp/.*',
              modifiers: ['value'],
            },
            {
              groupName: 'public',
              elementNamePattern: '^@public/.*',
              modifiers: ['value'],
            },
          ],
        },
      ],
      'perfectionist/sort-named-imports': [
        'error',
        { groups: ['type-import', 'value-import'], ignoreCase: false },
      ],
      'perfectionist/sort-named-exports': [
        'error',
        { groups: ['type-export', 'value-export'], ignoreCase: false },
      ],
      'perfectionist/sort-jsx-props': [
        'error',
        {
          groups: [
            'capitalized',
            'key',
            'ref',
            'unknown',
            'callback',
            'asChild',
          ],
          customGroups: [
            { groupName: 'asChild', elementNamePattern: '^asChild$' },
            { groupName: 'callback', elementNamePattern: '^on[A-Z]' },
            { groupName: 'capitalized', elementNamePattern: '^[A-Z]' },
            { groupName: 'key', elementNamePattern: '^key$' },
            { groupName: 'ref', elementNamePattern: '^ref$' },
          ],
          ignoreCase: false,
        },
      ],
    },
  },
)

export default config
