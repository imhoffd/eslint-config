import { fixupPluginRules } from '@eslint/compat'
import type { ESLint } from 'eslint'
import importX from 'eslint-plugin-import-x'
import react from 'eslint-plugin-react'

// ESLint does not allow two different plugins under one name, so every config
// in this package has to use these.

// eslint-plugin-import does not support ESLint 10. This fork is registered as
// `import` to keep the rule names.
export const importPlugin = importX as unknown as ESLint.Plugin

// Some rules use context and source code methods that ESLint 10 removed
export const reactPlugin: ESLint.Plugin = fixupPluginRules(react)
