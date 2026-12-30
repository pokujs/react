<div align="center">
<img height="180" alt="Poku's Logo" src="https://raw.githubusercontent.com/wellwelwel/poku/main/.github/assets/readme/poku.svg">

# @pokujs/react

Enjoying **Poku**? [Give him a star to show your support](https://github.com/wellwelwel/poku) 🌟

---

📘 [**Documentation**](https://github.com/pokujs/react#readme)

</div>

---

🧪 [**@pokujs/react**](https://github.com/pokujs/react) is a **Poku** plugin for React component testing with DOM adapters.

> [!TIP]
>
> Render React components in isolated test files — automatic TSX loader injection, DOM environment setup, and optional render metrics included.

---

## Quickstart

### Install

Start in a React project with `react` and `react-dom` installed. On Node.js,
install `tsx` in the project root. The plugin loads it in both isolation modes.

<table>
<tr>
<td width="225">

```bash
# Node.js
npm i -D poku tsx @pokujs/react
```

</td>
<td width="225">

```bash
# Bun
bun add -d @pokujs/react
```

</td>
<td width="225">

```bash
# Deno (optional)
deno add npm:@pokujs/react
```

</td>
</tr>
</table>

Install a DOM adapter (at least one is required):

<table>
<tr>
<td width="225">

```bash
# happy-dom (recommended)
npm i -D happy-dom \
  @happy-dom/global-registrator
```

</td>
<td width="225">

```bash
# jsdom
npm i -D jsdom
```

</td>
</tr>
</table>

### Enable the Plugin

These examples use ES modules (`"type": "module"` in `package.json`).

```js
// poku.config.js
import { reactTestingPlugin } from '@pokujs/react/plugin';
import { defineConfig } from 'poku';

export default defineConfig({
  plugins: [
    reactTestingPlugin({
      dom: 'happy-dom',
    }),
  ],
});
```

### Write Tests

```tsx
// tests/my-component.test.tsx
import { cleanup, render, screen } from '@pokujs/react';
import { afterEach, assert, test } from 'poku';
import React from 'react';

afterEach(cleanup);

test('renders a heading', () => {
  render(<h1>Hello</h1>);
  assert.strictEqual(screen.getByRole('heading').textContent, 'Hello');
});
```

Run `npx poku tests`. If your TypeScript configuration already uses the
automatic JSX runtime, you can omit the `React` import.

---

## Compatibility

### Library Support

| Package     | Supported range |
| ----------- | :-------------: |
| `react`     |     `>=18`      |
| `react-dom` |     `>=18`      |
| `poku`      |    `>=4.6.0`    |
| `happy-dom` |     `>=20`      |
| `jsdom`     |     `>=22`      |

### Isolation Support

| Isolation mode | Node validation |
| -------------- | :-------------: |
| `none`         |       ✅        |
| `process`      |       ✅        |

Shared-process runs rely on scoped cleanup slots from `@pokujs/dom`, so one test's `cleanup()` no longer tears down another concurrent test's mounted tree.

### Multi-Major Suite

Use this suite to verify React major compatibility locally:

```bash
npm run test:multi-major
```

It executes the full adapter tests twice, pinning React 18 and React 19 in sequence.

### Runtime × DOM Adapter

|                  | Node.js ≥ 20 | Bun ≥ 1 | Deno ≥ 2 |
| ---------------- | :----------: | :-----: | :------: |
| **happy-dom**    |      ✅      |   ✅    |    ✅    |
| **jsdom**        |      ✅      |   ✅    |    ⚠️    |
| **custom setup** |      ✅      |   ✅    |    ✅    |

> [!NOTE]
>
> `jsdom` under Deno may be unstable depending on Deno's npm compatibility layer for the current `jsdom` version. For Deno projects, prefer `happy-dom`.

---

## Options

```ts
reactTestingPlugin({
  /**
   * DOM adapter to use. Defaults to 'happy-dom'.
   * - 'happy-dom'       — fast, recommended for most tests
   * - 'jsdom'           — broader browser API coverage
   * - { setupModule }   — path to a custom DOM setup module
   */
  dom: 'happy-dom',

  /** Base URL assigned to the DOM environment. */
  domUrl: 'http://localhost:3000/',

  /**
   * Render metrics. Disabled by default.
   * Pass `true` for defaults, or an object for fine-grained control.
   */
  metrics: {
    enabled: true,
    topN: 5,
    minDurationMs: 0,
    reporter(summary) {
      console.log(summary.topSlowest);
    },
  },
});
```

---

## License

[MIT](./LICENSE)
