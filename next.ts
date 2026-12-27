import { type Config, defineConfig } from 'eslint/config'
import nextCoreWebVitals from 'eslint-config-next/core-web-vitals'
import react from './react.js'

// ./react.js and ./recommended.js provide the other plugins. ESLint does not
// allow two different plugins under one name.
const nextPlugins = new Set(['@next/next', 'jsx-a11y'])

// Leaves out the parsers, which would replace the one that rules with type
// information need, and the import rule and settings, which would override
// ./recommended.js
const next = (nextCoreWebVitals as Config[])
  .filter(({ name }) => name !== 'next/typescript')
  .map(({ plugins, settings, languageOptions, rules, ...config }): Config => ({
    ...config,
    ...(plugins && {
      plugins: Object.fromEntries(
        Object.entries(plugins).filter(([name]) => nextPlugins.has(name)),
      ),
    }),
    // Only where upstream has them: an entry with nothing but `ignores` applies
    // to all files, and any other key would end that
    ...(languageOptions && {
      languageOptions: { globals: languageOptions.globals ?? {} },
    }),
    ...(rules && {
      rules: Object.fromEntries(
        Object.entries(rules).filter(([name]) => !name.startsWith('import/')),
      ),
    }),
  }))

const config: Config[] = defineConfig(
  react,
  next,
  {
    files: ['./src/pages/**/*', './src/app/**/*'],
    rules: {
      'canonical/filename-match-exported': 'off',
      'import/prefer-default-export': 'off',
    },
  },
  {
    // Next.js needs the named export `useMDXComponents`
    files: ['**/mdx-components.{js,jsx,ts,tsx}'],
    rules: { 'import/prefer-default-export': 'off' },
  },
)

export default config
