import { type Config, defineConfig } from 'eslint/config'
import nextCoreWebVitals from 'eslint-config-next/core-web-vitals'
import react from 'eslint-plugin-react'
import tseslint from 'typescript-eslint'
import { importPlugin, reactPlugin } from './plugins.js'
import recommended from './recommended.js'

const sharedPlugins: Config['plugins'] = {
  '@typescript-eslint': tseslint.plugin,
  'import': importPlugin,
  'react': reactPlugin,
}

const next = (nextCoreWebVitals as Config[]).map(
  ({ plugins, settings, ...config }): Config => ({
    ...config,
    ...(plugins && {
      plugins: Object.fromEntries(
        Object.entries(plugins).map(([name, plugin]) => [
          name,
          sharedPlugins[name] ?? plugin,
        ]),
      ),
    }),
    // eslint-plugin-import-x reads `import-x/` settings
    ...(settings && {
      settings: Object.fromEntries(
        Object.entries(settings).map(([name, value]) => [
          name.replace(/^import\//, 'import-x/'),
          value,
        ]),
      ),
    }),
  }),
)

const config: Config[] = defineConfig(
  { ...react.configs.flat.recommended, plugins: { react: reactPlugin } },
  next,
  // Comes last so that its oxlint config also applies to the rules above
  recommended,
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

      // https://github.com/facebook/react/tree/main/packages/eslint-plugin-react-hooks
      // The oxlint config turns this off, but oxlint only reports it with its
      // `react` plugin, which is not on by default
      'react-hooks/exhaustive-deps': 'warn',
    },
  },
  {
    files: ['./src/pages/**/*', './src/app/**/*'],
    rules: {
      'canonical/filename-match-exported': 'off',
      'import/prefer-default-export': 'off',
    },
  },
)

export default config
