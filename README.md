# @imhoff/eslint-config

My personal ESLint config.

This is meant to be used alongside Prettier (with
[`@imhoff/prettier-config`](https://github.com/imhoffd/prettier-config/)).

## Usage

This config requires ESLint 10 (10.4 or later), Node.js 22.13 or later (or 24
and later), TypeScript below 6.1 and Prettier 3.

1. Remove existing `.eslintrc.*` file and `eslintConfig` in `package.json`, if
   present.
1. Install `eslint` and the config.

   ```
   npm install -D eslint @imhoff/eslint-config
   ```

   npm and pnpm install missing peer dependencies automatically. With other
   package managers, also install `prettier` and `typescript`.

1. Create `eslint.config.js` (or `eslint.config.mjs` if your `package.json` does
   not have `"type": "module"`):

   ```js
   import recommended from '@imhoff/eslint-config/recommended'
   import { defineConfig } from 'eslint/config'

   export default defineConfig([
     { ignores: ['dist/'] },
     recommended,
     {
       // Some rules need type information
       languageOptions: {
         parserOptions: {
           projectService: {
             // files that are not included in your tsconfig.json
             allowDefaultProject: ['eslint.config.js'],
           },
           tsconfigRootDir: import.meta.dirname,
         },
       },
     },
   ])
   ```

:memo: There is also a smaller base rule set, `@imhoff/eslint-config`.

### Add-ons

`recommended` has no rules for specific frameworks or tools. Add the ones your
project uses after it:

| Import                           | For                       | Also install                                     |
| -------------------------------- | ------------------------- | ------------------------------------------------ |
| `@imhoff/eslint-config/react`    | React without Next.js     |                                                  |
| `@imhoff/eslint-config/next`     | Next.js, includes `react` | `eslint-config-next`                             |
| `@imhoff/eslint-config/tailwind` | Tailwind CSS 4            | `eslint-plugin-tailwindcss`                      |
| `@imhoff/eslint-config/oxlint`   | Projects that run oxlint  | `eslint-plugin-oxlint`, same version as `oxlint` |

For example, with Next.js and Tailwind CSS:

```js
import next from '@imhoff/eslint-config/next'
import recommended from '@imhoff/eslint-config/recommended'
import tailwind from '@imhoff/eslint-config/tailwind'
import { defineConfig } from 'eslint/config'

export default defineConfig([
  recommended,
  next,
  tailwind,
  {
    settings: {
      tailwindcss: { cssConfigPath: './src/styles/globals.css' },
    },
  },
  // and `languageOptions` as above
])
```

### With Next.js

`next` already includes `eslint-config-next`. Don't add that to your config as
well, or ESLint fails with "Cannot redefine plugin".

### With Tailwind CSS

Set `cssConfigPath` to the CSS file that imports Tailwind, as in the example.
Without it, ESLint fails when it can't find `src/style.css`.

### With oxlint

`oxlint` turns off the ESLint rules that oxlint covers, so put it last. oxlint
only reports some of them if you turn on its plugins in `.oxlintrc.json`.
Without the `react` plugin, for example, nothing reports
`react-hooks/exhaustive-deps`.

```json
{
  "plugins": [
    "eslint",
    "typescript",
    "unicorn",
    "oxc",
    "react",
    "jsx-a11y",
    "nextjs"
  ]
}
```

### Upgrading from version 4

- `next` no longer includes `recommended`. Add both.
- The Tailwind CSS rules moved to `tailwind`. Add it, or they no longer run.
- The rules that oxlint covers are on again. Add `oxlint` if you run oxlint.
- Remove `eslint-config-next` from your ESLint config if you use `next`.
- In the Tailwind settings, rename `config` to `cssConfigPath` and `callees` to
  `functions`.
- Rename `unicorn/prevent-abbreviations` to `unicorn/name-replacements`.

### With Prettier and `@imhoff/prettier-config`

1. Set up Prettier and
   [`@imhoff/prettier-config`](https://github.com/imhoffd/prettier-config/).
1. When using with Prettier and `@imhoff/prettier-config`, ESLint should run
   first. Set up your scripts in `package.json` like this:

   ```json
     "scripts": {
       "lint": "npm run eslint && npm run prettier -- --check",
       "fmt": "npm run eslint -- --fix && npm run prettier -- --write",
       "prettier": "prettier \"**/*.ts\"",
       "eslint": "eslint ."
     }
   ```

   - `npm run lint`: for checking if ESLint and Prettier complain
   - `npm run fmt`: attempt to autofix lint issues and autoformat code

   :memo: Not every rule in this configuration is autofixable, so `npm run fmt`
   may continue failing until lint issues are addressed manually.

### With Captain Hook

1. Install [captainhook](https://github.com/imhoffd/captainhook):

   ```
   npm install -D captainhook
   ```

1. Add the following to `package.json`:

   ```json
   "hooks": {
     "pre-commit": "npm run lint"
   },
   ```

## Releasing

Run `npm version <patch|minor|major>`, then `git push --follow-tags`. CI
publishes tags that start with `v` to npm.

npm trusts the `ci.yml` workflow in `imhoffd/eslint-config` to publish the
package, so there is no token to manage. This is set under Trusted Publisher in
the package's settings on npm.
