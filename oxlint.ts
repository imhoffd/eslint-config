import { type Config, defineConfig } from 'eslint/config'
import oxlint from 'eslint-plugin-oxlint'

// Turns off the rules that oxlint covers, so it has to come last
const config: Config[] = defineConfig(oxlint.configs['flat/recommended'])

export default config
