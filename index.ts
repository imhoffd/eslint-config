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
      // Instead of the unicorn rule, which also reports arrays of strings
      '@typescript-eslint/require-array-sort-compare': [
        'error',
        { ignoreStringArrays: true },
      ],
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
      // The strict preset, but with numbers allowed
      '@typescript-eslint/restrict-template-expressions': [
        'error',
        {
          allowAny: false,
          allowBoolean: false,
          allowNever: false,
          allowNullish: false,
          allowNumber: true,
          allowRegExp: false,
        },
      ],

      // https://github.com/sindresorhus/eslint-plugin-unicorn/tree/main/docs/rules
      'unicorn/catch-error-name': 'off',
      // Its fix gives names like `isShowPlace`, and it rejects names that a
      // framework sets, such as `dynamicParams` in Next.js
      'unicorn/consistent-boolean-name': 'off',
      'unicorn/consistent-class-member-order': 'off',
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
      // Some libraries pass context as `this`. TypeScript finds the mistakes with
      // `noImplicitThis`.
      'unicorn/no-this-outside-of-class': 'off',
      // Tests, caches and lazy setup often assign to top-level variables
      'unicorn/no-top-level-assignment-in-function': 'off',
      'unicorn/no-typeof-undefined': 'off',
      'unicorn/no-useless-undefined': 'off',
      // Setting `onmessage` also starts a `MessagePort`
      'unicorn/prefer-add-event-listener': 'off',
      'unicorn/prefer-code-point': 'off',
      // The fixes of this rule and `prefer-early-return` give conditions such as
      // `if (!(a && b))`
      'unicorn/prefer-continue': 'off',
      'unicorn/prefer-early-return': 'off',
      'unicorn/prefer-event-target': 'off',
      'unicorn/prefer-export-from': 'off',
      'unicorn/prefer-global-this': 'off',
      'unicorn/prefer-minimal-ternary': 'off',
      // `Number()` and `parseInt()` differ for input such as `12px`
      'unicorn/prefer-number-coercion': 'off',
      // A wrong reorder can break a null check that protects the next condition
      'unicorn/prefer-simple-condition-first': 'off',
      'unicorn/prefer-spread': 'off',
      'unicorn/prefer-string-replace-all': 'off',
      // Its fix can give code that fails `no-constant-binary-expression`
      'unicorn/prefer-string-slice': 'off',
      'unicorn/prefer-top-level-await': 'off',
      // `@typescript-eslint/require-array-sort-compare` replaces it
      'unicorn/require-array-sort-compare': 'off',
      // Its fix misses `preventDefault()` calls on `window.event`, which do nothing
      // in a passive listener
      'unicorn/require-passive-events': 'off',
      'unicorn/single-line-block-comment-style': 'off',
      'unicorn/name-replacements': 'off',

      // These suggest language features newer than ES2022 or web APIs newer than
      // 2022, whatever the project targets
      'unicorn/no-array-reverse': 'off',
      'unicorn/no-array-sort': 'off',
      'unicorn/no-array-splice': 'off',
      'unicorn/prefer-abort-signal-any': 'off',
      'unicorn/prefer-array-find': ['error', { checkFromLast: false }],
      'unicorn/prefer-array-from-async': 'off',
      'unicorn/prefer-array-last-methods': 'off',
      'unicorn/prefer-dom-node-html-methods': 'off',
      'unicorn/prefer-group-by': 'off',
      'unicorn/prefer-iterator-helpers': 'off',
      'unicorn/prefer-iterator-to-array': 'off',
      'unicorn/prefer-iterator-zip': 'off',
      'unicorn/prefer-promise-try': 'off',
      'unicorn/prefer-promise-with-resolvers': 'off',
      'unicorn/prefer-set-methods': 'off',
      'unicorn/prefer-url-can-parse': 'off',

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
  {
    // JavaScript files cannot have type annotations. With `files` instead,
    // ESLint would also pick up `.jsx` files in projects that don't lint them.
    ignores: ['**/*.{ts,tsx,mts,cts}'],
    rules: {
      '@typescript-eslint/explicit-module-boundary-types': 'off',
    },
  },
)

export default config
