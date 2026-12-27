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
        // With a function in this list, the plugin checks the object keys in its
        // arguments, but also takes variable names for classes, such as
        // `className` in `clsx('p-2', className)`
        parseKeyFunctions: [],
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
      // Its fix turns `px` into `rem`, which is a different size unless the root
      // font size is 16px
      'tailwindcss/no-unnecessary-arbitrary-value': 'off',
    },
  },
)

export default config
