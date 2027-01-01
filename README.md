<p align="center">
  <a href="https://effnd.tech/css/">
    <img alt="effcss" src="https://effnd.tech/css/logo.svg" height="256px" />
  </a>
</p>

<h1 align="center">EffCSS</h1>

<div align="center">

[![license](https://badgen.net/static/license/Apache%202.0/blue)](https://github.com/msabitov/effcss/blob/master/LICENSE)
[![npm latest package](https://badgen.net/npm/v/effcss)](https://www.npmjs.com/package/effcss)
[![Coverage Status](https://coveralls.io/repos/github/msabitov/effcss/badge.svg?branch=master)](https://coveralls.io/github/msabitov/effcss?branch=master)
![npm package minimized gzipped size](https://img.shields.io/bundlejs/size/effcss?cacheSeconds=0)
![install size](https://badgen.net/packagephobia/install/effcss)
![NPM Downloads](https://img.shields.io/npm/dm/effcss)
![GitHub Repo stars](https://img.shields.io/github/stars/msabitov/effcss)

</div>

EffCSS is a self-confident CSS-in-TS library based only on the browser APIs. Use the full power of JS and TS to create styles.

> **Note:** EffCSS is **a runtime library**. If you're looking for **a zero runtime tool** with similar API - try [CSS-Zero](https://effnd.tech/css-zero/)

## Some features

- zero-dependency,
- framework agnostic,
- small and tree-shakeable,
- lazy by default,
- based on native CSS nesting,
- provides selectors isolation and minification out of the box,
- compatible with any rendering (CSR, SSR, SSG).

## Links

- [Docs](https://effnd.tech/css/)
- [Article about EffCSS v6](https://effnd.hashnode.dev/effcss-v6)
- [SourceCraft](https://sourcecraft.dev/msabitov/effcss)
- [GitHub](https://github.com/msabitov/effcss)
- [NPM](https://www.npmjs.com/package/effcss)
- [vite-plugin-effcss (v2)](https://www.npmjs.com/package/vite-plugin-effcss) - CSR tool injecting generated CSS into HTML, that allows to eliminate FOUC and speed up the first rendering due to style hydration.

## Installation

Type in your terminal:

```sh
# npm
npm i effcss

# pnpm
pnpm add effcss

# yarn
yarn add effcss
```

> **Note:** EffCSS is **ESM-only**.

## CSS types & TS autocompletion

EffCSS ships with built-in autocompletion for CSS properties, so every style rule is typed out of the box.

> **Note:** autocompletion suggests property names but does **not** catch typos. Style rules accept arbitrary keys (nested selectors, custom properties), so a misspelled property name is not reported as an error — this removes strict constraints but requires greater attention on your part.

If you want to add your own properties or extend the built-in set — for example with the full [`csstype`](https://www.npmjs.com/package/csstype) definitions — define `EffCSS.Properties` once in your project via global namespace augmentation:

```sh
npm i -D csstype
```

Then combine with EffCSS

```ts
// env.d.ts
import type { Properties as CSSProperties } from 'csstype';

declare global {
    namespace EffCSS {
        interface Properties extends CSSProperties {}
    }
}

export {};
```

Now every style rule gets full `csstype` autocompletion.

## Usage

### Selectors

`id` and `className` return a **selector resolver**. Call it or coerce it to a string to materialize the unique token — both give the same result:

```ts
import { id, className } from 'effcss';

const btn = className({ color: 'white' });
btn(); // 'f_6-0'
'' + btn; // 'f_6-0'

const badge = id({ backgroundColor: 'red' });
badge(); // 'f_5-0'
'' + badge; // 'f_5-0'

// function form when styles reference tokens (see "Lazy styles & tokens")
const size = variable('12px');
const padded = className(() => ({ padding: size() }));
padded(); // 'f_6-1'
```

#### Tailwind-style modifiers

Pass one or more **modifiers** to the selector resolver to create variants of the same base rule. Each variant gets its own token, cached per modifier set. Pseudo-classes are appended to the selector; at-rules (`@media`, `@container`) wrap the rule at a different nesting level:

```ts
const box = className(() => ({ color: 'red' }));

box(); // 'f_6-0' -> `.f_6-0 { color: red; }`
box(':hover'); // 'f_6-1' -> `.f_6-1:hover { color: red; }`
box('@media (max-width: 700px)'); // 'f_6-2' -> `@media (max-width: 700px) { .f_6-2 { ... } }`
box('@media (max-width: 700px)', ':hover'); // 'f_6-3' -> `@media (...) { .f_6-3:hover { ... } }`

// a modifier may contain another token (coerced to its selector)
const list = className(() => ({ ['& > ' + box]: { margin: 0 } }));
```

The same base rule is reused across variants — conditions are applied **where the rule is used**, not baked into its definition. This is the key difference from writing conditions via native CSS nesting, which fixes them within the rule.

### Lazy styles & tokens

If your styles reference other **tokens** (resolvers), wrap them in a function `() => ({...})`. A plain object is parsed eagerly, so an already-materialized token inside it is a module-level side effect — the resolver throws a `TypeError` on first use:

```ts
const size = variable('12px');

// ❌ throws on usage: the rule contains a resolver result
const broken = className({ padding: size() }); // size() -> side-effect
broken(); // TypeError

// ✅ lazy: the token is resolved only when the rule is used
className(() => ({ padding: size() }));
```

The error is raised when the resolver is first called or coerced to a string. This keeps `/*#__PURE__*/` honest, so unused style definitions are tree-shaken away instead of crashing the module.

The guard matches the token shape, not a particular context key, so a token from another context (or from the global one) is reported as well.

A value that merely looks like a token (`<key>_<type>-<counter>`) is a false positive. Use the function form for such values:

```ts
// ❌ false positive: `_1-x` looks like a token
className({ backgroundImage: 'url(icon_1-x.svg)' })();

// ✅ the function form is not guarded
className(() => ({ backgroundImage: 'url(icon_1-x.svg)' }))();
```

This applies to every utility that accepts an object with tokens: `className`, `id`, `style` and `animation`.

### At-rules

**variable** — returns a variable resolver with `var()` and can apply fallback in functional form:

```ts
const accent = variable('#ff0');
'' + accent; // '--f_2-0'
accent(); // 'var(--f_2-0)'
accent('green'); // 'var(--f_2-0, green)'
```

**animation** — returns a keyframes name resolver:

```ts
const spin = animation({ from: { transform: 'rotate(0)' }, to: { transform: 'rotate(360deg)' } });
spin(); // 'f_3-0'
'' + spin; // 'f_3-0'

// function form when keyframes reference EffCSS tokens
const grow = animation(() => ({ from: { height: size() }, to: { height: '100px' } }));
grow(); // 'f_3-1'
```

**container** — returns a lazy container-name resolver. It does not emit any CSS: the name is allocated on first use, and nothing is inserted into the stylesheet. String coercion gives the `@container <name>` query prefix, calling gives `name / type`. The `up`/`down` helpers build container query strings; both use range syntax by default and accept an explicit `min`/`max` syntax:

```ts
const card = container('inline-size');
'' + card; // '@container f_4-0'
card(); // 'f_4-0 / inline-size'

card.down(100); // '@container f_4-0 (width < 100px)'
card.down(100, { syntax: 'max' }); // '@container f_4-0 (max-width: 100px)'
card.up(100); // '@container f_4-0 (width > 100px)'
card.up(100, { syntax: 'min' }); // '@container f_4-0 (min-width: 100px)'
card.up(100, { property: 'height' }); // '@container f_4-0 (height > 100px)'
```

Number values are treated as pixels, strings are used as-is. Without a type the container gets the `normal` type. `up` switches to the classic form only with `syntax: 'min'`, `down` only with `syntax: 'max'`; any other value falls back to range syntax.

**mediaUp** and **mediaDown** — build a dictionary of media queries:

```ts
mediaUp({ s: 200, m: '40rem' });
// { s: '@media (width > 200px)', m: '@media (width > 40rem)' }

mediaDown({ s: 200, m: '40rem' });
// { s: '@media (width < 200px)', m: '@media (width < 40rem)' }
```

Both use range syntax by default. Pass `syntax` to switch to the classic `min-*`/`max-*` form, and `property` to query the height axis:

```ts
mediaUp({ s: 200 }, { syntax: 'min' }); // { s: '@media (min-width: 200px)' }
mediaDown({ s: 200 }, { syntax: 'max' }); // { s: '@media (max-width: 200px)' }
mediaUp({ s: 600 }, { property: 'height' }); // { s: '@media (height > 600px)' }
```

`mediaUp` accepts only `syntax: 'min'` and `mediaDown` only `syntax: 'max'`. Passing the opposite value is not supported. Both helpers are pure and independent of the context — they never generate CSS.

**font** — callable string with the bare family name and optional fallbacks:

```ts
const Inter = font({ src: "url('/inter.woff2')" });
Inter(); // 'f_1-0'
Inter('sans-serif'); // 'f_1-0, sans-serif'
```

**layers** — returns an object of callable strings, one per layer name:

```ts
const myLayers = layers(['reset', 'base']);
myLayers.reset(); // '@layer f_0-0'
'' + myLayers.reset; // '@layer f_0-0'
```

### Complex styles

```ts
import { style, theme } from 'effcss';
```

**style** — returns an empty string resolver that injects arbitrary styles on the first usage:

```ts
const custom = style({ body: { margin: 0 } });
custom(); // ''
'' + custom; // ''

// use function when using tokens inside style
const themed = style(() => ({ body: { color: accent(), ['& > ' + btn]: { marginTop: '1rem' } } }));
themed(); // ''
```

**Native CSS nesting** — any style object supports nested selectors, so you can add pseudo-classes, attributes, children and combinators:

```ts
const card = className({
    padding: '1rem',
    '&:hover': { boxShadow: '0 0 8px' }, // `.f_6-0:hover`
    '&[data-active]': { borderColor: 'blue' }, // `.f_6-0[data-active]`
    '& > .title': { fontWeight: 600 } // `.f_6-0 > .title`
});
```

Nested keys are emitted as-is (native CSS nesting), so `&` refers to the current selector.

Inside **functional forms** you can even pass whole selectors (tokens) as nested keys — they are resolved lazily when the rule is used:

```ts
const card = className(() => ({
    padding: '1rem',
    ['& > ' + btn]: { marginTop: '1rem' } // `& > .f_6-0`
}));
```

**theme** — returns a controller object with `vars`, `list`, `get` and `set`. `options` is required; `initial` is optional (if omitted, no theme is active until `set` is called):

```ts
const myTheme = theme({
    vars: { bg: '#eff' },
    options: { light: { bg: '#eff' }, dark: { bg: '#111' } },
    initial: 'light'
});
myTheme.get(); // 'light'
myTheme.set('dark'); // true
```

### Isolated contexts

`context()` creates an isolated style generation context with its own key, counters and stylesheets. Tokens never collide across contexts:

```ts
import { context, getContexts } from 'effcss';

const ctx = context({ key: 'app' });
const btn = ctx.className({ color: 'white' });
btn(); // 'app_6-0'

ctx.serialize(); // '<style data-effcss-key="app-6" data-effcss-count="1">...</style>'
// by the way, ctx + '' === ctx.serialize()
ctx.clear(); // wipes styles, keeps the context usable
ctx.dispose(); // permanently destroys the context
```

`getContexts()` returns object with all active contexts excluding global one:

```ts
const ctx = context({ key: 'app' });
getContexts(); // { app: ctx }
```

### SSR

```ts
import { className, serialize } from 'effcss';

className({ color: 'white' })();

// render the generated `<style>` tags into HTML string
const html = serialize();
```

### Global config

```ts
import { setConfig, getConfig } from 'effcss';

setConfig({ key: 'app' }); // must be called before the first usage
getConfig(); // { key: 'app' }
```

That's all. Enjoy simplicity.
