import { type Config, defineConfig } from 'eslint/config'
import tailwindcss from 'eslint-plugin-tailwindcss'

// Only the plugins and rules are used. The upstream config also has `files`,
// which would make ESLint pick up `.vue` and `.svelte` files that this package
// has no parser for.
const { plugins, rules } = tailwindcss.configs.recommended as Config

const config: Config[] = defineConfig(
  { name: 'tailwindcss/recommended', plugins, rules },
  {
    settings: {
      tailwindcss: {
        functions: ['clsx', 'cva', 'cn'],
      },
    },
    rules: {
      // https://github.com/francoismassart/eslint-plugin-tailwindcss/tree/master/docs/rules
      'tailwindcss/classnames-order': 'error',
      'tailwindcss/enforces-negative-arbitrary-values': 'error',
      'tailwindcss/enforces-shorthand': 'error',
      'tailwindcss/no-arbitrary-value': 'off',
      'tailwindcss/no-contradicting-classname': 'error',
      'tailwindcss/no-custom-classname': 'error',
    },
  },
)

export default config
