import { fixupPluginRules } from '@eslint/compat'
import { type Config, defineConfig } from 'eslint/config'
import recommended from './recommended.js'
import reactPlugin from 'eslint-plugin-react'

// Some rules use context and source code methods that ESLint 10 removed
const react = fixupPluginRules(reactPlugin)

const config: Config[] = defineConfig(
  recommended,
  { ...reactPlugin.configs.flat.recommended, plugins: { react } },
  {
    rules: {
      // https://github.com/jsx-eslint/eslint-plugin-react
      'react/react-in-jsx-scope': 'error',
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
  {
    files: ['./src/pages/**/*', './src/app/**/*'],
    rules: {
      // 'canonical/filename-match-exported': 'off',
      // 'import/prefer-default-export': 'off',
    },
  },
)

export default config
