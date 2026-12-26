# @imhoff/eslint-config

My personal ESLint config.

This is meant to be used alongside Prettier (with
[`@imhoff/prettier-config`](https://github.com/imhoffd/prettier-config/)).

## Usage

This config requires ESLint 10 (10.4 or later), Node.js 22.13 or later (or 24
and later), TypeScript below 6.1, Tailwind CSS 4, Prettier 3 and oxlint 1.99.

1. Remove existing `.eslintrc.*` file and `eslintConfig` in `package.json`, if
   present.
1. Install `eslint` and the config.

   ```
   npm install -D eslint @imhoff/eslint-config
   ```

   npm and pnpm install missing peer dependencies automatically. With other
   package managers, also install `oxlint`, `prettier`, `tailwindcss` and
   `typescript`.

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

:memo: You can also use the base rule set, `@imhoff/eslint-config`, or the rule
set for React and Next.js, `@imhoff/eslint-config/next`.

### With Next.js

`@imhoff/eslint-config/next` needs `next` to be installed.

Rules that oxlint also has are turned off in ESLint, including
`react-hooks/exhaustive-deps` and most Next.js and accessibility rules. oxlint
only reports them if you turn on its plugins in `.oxlintrc.json`:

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

### With Tailwind CSS

Classes are checked against Tailwind's default theme. If you have your own
theme, add the path of your CSS entry point to `eslint.config.js`:

```js
{
  settings: {
    tailwindcss: { cssConfigPath: './src/styles/tailwind.css' },
  },
},
```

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
