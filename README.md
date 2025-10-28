# ESLint Plugin Directives

An ESLint plugin for js/ts directives.

## Installation

```bash
npm i -D eslint-plugin-directives
```

## Usage

Add `directives` to the plugins section of your ESLint configuration file and configure the rules:

```js
// eslint.config.js
import eslint from '@eslint/js';
import { defineConfig } from 'eslint/config';
import directives from 'eslint-plugin-directives';

export default defineConfig({
  plugins: { directives },
  rules: {
    'directives/no-directives': 'error',
  },
});
```

## Available Rules

🔧 - Automatically fixable by the [`--fix` CLI option](https://eslint.org/docs/latest/use/command-line-interface#--fix).

💡 - Manually fixable by [editor suggestions](https://eslint.org/docs/latest/use/core-concepts#rule-suggestions).

✅ - Enabled in the recommended configuration.

| Rule ID                    | Description                    | 🔧  | 💡  | ✅  |
| -------------------------- | ------------------------------ | --- | --- | --- |
| `directives/no-directives` | Disallow the use of directives |     |     |     |
