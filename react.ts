import { fixupPluginRules } from '@eslint/compat'
import type { ESLint } from 'eslint'
import { type Config, defineConfig } from 'eslint/config'
import react from 'eslint-plugin-react'
import reactHooks from 'eslint-plugin-react-hooks'

const config: Config[] = defineConfig(
  {
    ...react.configs.flat.recommended,
    name: 'react/recommended',
    // Some rules use context and source code methods that ESLint 10 removed
    plugins: { react: fixupPluginRules(react) },
    settings: { react: { version: 'detect' } },
  },
  {
    name: 'react-hooks/recommended',
    plugins: { 'react-hooks': reactHooks as unknown as ESLint.Plugin },
    rules: reactHooks.configs.recommended.rules,
  },
  {
    rules: {
      // https://github.com/jsx-eslint/eslint-plugin-react
      // Unnecessary with the automatic JSX runtime
      'react/react-in-jsx-scope': 'off',
      'react/function-component-definition': [
        'error',
        {
          namedComponents: 'arrow-function',
          unnamedComponents: 'arrow-function',
        },
      ],
      'react/button-has-type': 'error',
      'react/jsx-no-leaked-render': ['error', { validStrategies: ['ternary'] }],
      'react/forward-ref-uses-ref': 'error',
      'react/no-unstable-nested-components': ['error', { allowAsProps: true }],
    },
  },
)

export default config
