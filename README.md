# Stylio

**Lightweight, framework-agnostic CSS utility library with theme support.**

Works everywhere: Angular, React, Vue, Svelte, SPFx, static HTML — any UI framework or none at all.

## Key Principles

- **Zero side effects** — Importing Stylio will never break your existing app. All styles are opt-in via CSS classes.
- **Dual-class output** — Every class is available both prefixed (`.st-btn`) and unprefixed (`.btn`). Use `st-` for guaranteed Stylio styles; use unprefixed when you want browser/cascade to decide.
- **No conflicts** — The `st-` prefix (e.g., `.st-btn`, `.st-p-4`, `.st-flex`) safely coexists with Bootstrap, Tailwind, or any other library.
- **No learning curve** — Class names are intuitive: `.st-text-red`, `.st-bg-primary`, `.st-flex`, `.st-p-4`, `.st-shadow-lg`.
- **Lightweight** — Import only what you need. Each package is independent.
- **Theme-aware** — Light/dark theme out of the box via OS preference, CSS class, or data attribute.
- **All browsers** — Uses CSS custom properties with sensible defaults. No JS runtime needed.
- **Overridable** — Every design token is a CSS variable you can override.

## Packages

| Package | Contents | Install |
|---------|----------|---------|
| `@stylio/core` | CSS variables, themes, typography, buttons, forms | `npm i @stylio/core` |
| `@stylio/layouts` | Grid, flexbox, containers, spacing, display utilities | `npm i @stylio/layouts` |
| `@stylio/colors` | Text, background, border colors + shadows | `npm i @stylio/colors` |
| `@stylio/animations` | Transitions & keyframe animations | `npm i @stylio/animations` |
| `@stylio/tokens` | Design tokens as JS/JSON for frameworks | `npm i @stylio/tokens` |

## Quick Start

### Static HTML / CDN

```html
<link rel="stylesheet" href="https://unpkg.com/@stylio/core/dist/core.css" />
<link rel="stylesheet" href="https://unpkg.com/@stylio/layouts/dist/layouts.css" />
<link rel="stylesheet" href="https://unpkg.com/@stylio/colors/dist/colors.css" />
<link rel="stylesheet" href="https://unpkg.com/@stylio/animations/dist/animations.css" />
```

### npm (any framework)

```bash
npm install @stylio/core @stylio/layouts @stylio/colors @stylio/animations
```

```css
/* In your global CSS or main entry file */
@import '@stylio/core/dist/core.css';
@import '@stylio/layouts/dist/layouts.css';
@import '@stylio/colors/dist/colors.css';
@import '@stylio/animations/dist/animations.css';
```

## Dual-Class System

Every utility class is output in two forms:

```html
<!-- Prefixed: guaranteed Stylio styles (safe with any other library) -->
<button class="st-btn st-btn-primary st-p-4">Save</button>

<!-- Unprefixed: same styles, but can be overridden by cascade -->
<button class="btn btn-primary p-4">Save</button>

<!-- Mix and match freely -->
<div class="st-flex gap-4 st-items-center">...</div>
```

Use `st-` prefixed classes when you want guaranteed isolation. Use unprefixed when you're the only CSS library in the project or want natural class names.

## Theme Switching

Stylio supports three mechanisms (all work simultaneously):

```html
<!-- 1. Automatic: follows OS preference (no code needed) -->

<!-- 2. CSS class on <html> or any ancestor -->
<html class="theme-dark">

<!-- 3. data-theme attribute on any element -->
<div data-theme="dark">
  <!-- dark theme scoped here -->
</div>
```

Toggle via JS:
```js
document.documentElement.classList.toggle('theme-dark');
```

## Base Styles (Zero-Config Beautification)

Stylio automatically enhances raw HTML elements — headings, links, code blocks, tables, forms, buttons — using CSS `@layer`. This means:

- **Your HTML looks good immediately** without adding any classes
- **Your existing styles always win** — `@layer` ensures non-layered CSS has higher priority
- **No layout changes** — margins, padding, display, width are untouched (browser defaults preserved)
- **Only appearance enhanced** — fonts, colors, borders, accent-color, subtle interactions

```html
<!-- These look good with zero classes thanks to @layer stylio.base -->
<h1>Clean heading with proper font</h1>
<a href="#">Themed link with hover effect</a>
<code>Styled code block</code>
<blockquote>Accent-bordered quote</blockquote>
<button>Subtle styled button</button>
<input type="text" placeholder="Themed input with focus ring" />
<details><summary>Expandable</summary>Content here</details>
```

> **How @layer works:** Styles inside `@layer` have lower priority than regular CSS. If you write `a { color: green; }` anywhere in your app, it beats Stylio's `a { color: blue; }` — no specificity battle, no `!important` needed.

To override base styles selectively:
```css
/* This automatically wins over @layer stylio.base */
blockquote { border-left-color: hotpink; }
input:focus { box-shadow: 0 0 0 3px rgba(255, 0, 0, 0.2); }
```

---

## Semantic Color Aliases

Colors have multiple names for convenience:

| Color | Aliases |
|-------|---------|
| Red | `.st-text-red`, `.st-text-danger`, `.st-text-error` |
| Orange | `.st-text-orange`, `.st-text-warning` |
| Yellow | `.st-text-yellow`, `.st-text-caution` |
| Green | `.st-text-green`, `.st-text-success` |
| Blue | `.st-text-blue`, `.st-text-info` |
| Purple | `.st-text-purple`, `.st-text-secondary` |

Same aliases work for `.st-bg-*` and `.st-border-*` classes.

## Responsive Breakpoints

| Prefix | Min-width |
|--------|-----------|
| (none) | 0px (mobile-first default) |
| `st-sm-`  | 576px |
| `st-md-`  | 768px |
| `st-lg-`  | 992px |
| `st-xl-`  | 1200px |
| `st-xxl-` | 1400px |

```html
<div class="st-grid st-grid-cols-1 st-sm-grid-cols-2 st-lg-grid-cols-4 st-gap-4">
  <!-- Responsive grid: 1 col mobile, 2 col tablet, 4 col desktop -->
</div>
```

---

## Installation Guide

### Option 1: Install Everything

```bash
npm install @stylio/core @stylio/layouts @stylio/colors @stylio/animations
```

Then import in your app entry point:

```css
@import '@stylio/core/dist/core.css';
@import '@stylio/layouts/dist/layouts.css';
@import '@stylio/colors/dist/colors.css';
@import '@stylio/animations/dist/animations.css';
```

### Option 2: Pick Only What You Need

```bash
# Minimum recommended setup
npm install @stylio/core @stylio/layouts
```

> **Note:** `@stylio/core` is always required — it provides the CSS variables that all other packages depend on.

### Option 3: CDN (No Build Step)

Add directly to any HTML page. No npm, no bundler:

```html
<link rel="stylesheet" href="https://unpkg.com/@stylio/core/dist/core.css" />
<link rel="stylesheet" href="https://unpkg.com/@stylio/layouts/dist/layouts.css" />
<link rel="stylesheet" href="https://unpkg.com/@stylio/colors/dist/colors.css" />
<link rel="stylesheet" href="https://unpkg.com/@stylio/animations/dist/animations.css" />
```

### Framework-Specific Setup

#### React / Next.js

```jsx
// app/layout.tsx or index.tsx
import '@stylio/core/dist/core.css';
import '@stylio/layouts/dist/layouts.css';
import '@stylio/colors/dist/colors.css';
import '@stylio/animations/dist/animations.css';

export default function App() {
  return <button className="st-btn st-btn-primary">Click me</button>;
}
```

#### Angular

```typescript
// angular.json → styles array
{
  "styles": [
    "node_modules/@stylio/core/dist/core.css",
    "node_modules/@stylio/layouts/dist/layouts.css",
    "node_modules/@stylio/colors/dist/colors.css",
    "node_modules/@stylio/animations/dist/animations.css"
  ]
}
```

```html
<!-- Then use in any component template -->
<button class="st-btn st-btn-primary st-btn-lg">Submit</button>
```

#### Vue.js

```js
// main.js or main.ts
import '@stylio/core/dist/core.css';
import '@stylio/layouts/dist/layouts.css';
import '@stylio/colors/dist/colors.css';
import '@stylio/animations/dist/animations.css';
```

```html
<!-- In any .vue component -->
<template>
  <div class="st-container st-p-4">
    <h1 class="st-heading-2 st-text-primary">Hello Stylio</h1>
  </div>
</template>
```

#### SPFx (SharePoint Framework)

```typescript
// In your web part's onInit or top-level require
require('@stylio/core/dist/core.css');
require('@stylio/layouts/dist/layouts.css');
require('@stylio/colors/dist/colors.css');
```

#### Svelte / SvelteKit

```html
<!-- src/routes/+layout.svelte -->
<script>
  import '@stylio/core/dist/core.css';
  import '@stylio/layouts/dist/layouts.css';
  import '@stylio/colors/dist/colors.css';
  import '@stylio/animations/dist/animations.css';
</script>

<slot />
```

#### Nuxt 3

```typescript
// nuxt.config.ts
export default defineNuxtConfig({
  css: [
    '@stylio/core/dist/core.css',
    '@stylio/layouts/dist/layouts.css',
    '@stylio/colors/dist/colors.css',
    '@stylio/animations/dist/animations.css',
  ],
});
```

#### Astro

```astro
---
// src/layouts/Layout.astro
import '@stylio/core/dist/core.css';
import '@stylio/layouts/dist/layouts.css';
import '@stylio/colors/dist/colors.css';
import '@stylio/animations/dist/animations.css';
---

<html>
  <body>
    <slot />
  </body>
</html>
```

#### Remix

```typescript
// app/root.tsx
import '@stylio/core/dist/core.css';
import '@stylio/layouts/dist/layouts.css';
import '@stylio/colors/dist/colors.css';
import '@stylio/animations/dist/animations.css';
```

#### SolidJS / SolidStart

```typescript
// src/index.tsx or src/root.tsx
import '@stylio/core/dist/core.css';
import '@stylio/layouts/dist/layouts.css';
import '@stylio/colors/dist/colors.css';
import '@stylio/animations/dist/animations.css';
```

#### Qwik / QwikCity

```typescript
// src/root.tsx
import '@stylio/core/dist/core.css';
import '@stylio/layouts/dist/layouts.css';
import '@stylio/colors/dist/colors.css';
import '@stylio/animations/dist/animations.css';
```

#### Lit / Web Components

```javascript
// Import globally in your app entry point
import '@stylio/core/dist/core.css';
import '@stylio/layouts/dist/layouts.css';

// Note: For Shadow DOM components, you'll need to adopt the stylesheet:
// const sheet = new CSSStyleSheet();
// sheet.replaceSync(stylioCSS);
// this.shadowRoot.adoptedStyleSheets = [sheet];
```

#### Blazor (Server / WASM)

```html
<!-- wwwroot/index.html or Pages/_Host.cshtml -->
<link rel="stylesheet" href="_content/node_modules/@stylio/core/dist/core.css" />
<link rel="stylesheet" href="_content/node_modules/@stylio/layouts/dist/layouts.css" />
<link rel="stylesheet" href="_content/node_modules/@stylio/colors/dist/colors.css" />
<link rel="stylesheet" href="_content/node_modules/@stylio/animations/dist/animations.css" />
```

Or via CSS import in `wwwroot/css/app.css`:
```css
@import '../../node_modules/@stylio/core/dist/core.css';
@import '../../node_modules/@stylio/layouts/dist/layouts.css';
@import '../../node_modules/@stylio/colors/dist/colors.css';
@import '../../node_modules/@stylio/animations/dist/animations.css';
```

#### WordPress / PHP

```php
// functions.php (after npm install in your theme)
function enqueue_stylio() {
  wp_enqueue_style('stylio-core', get_template_directory_uri() . '/node_modules/@stylio/core/dist/core.css');
  wp_enqueue_style('stylio-layouts', get_template_directory_uri() . '/node_modules/@stylio/layouts/dist/layouts.css');
  wp_enqueue_style('stylio-colors', get_template_directory_uri() . '/node_modules/@stylio/colors/dist/colors.css');
}
add_action('wp_enqueue_scripts', 'enqueue_stylio');
```

Or copy the CSS files to your theme's `assets/` folder and reference them directly.

---

## Usage Guide

### Colors

```html
<!-- Text colors -->
<p class="st-text-primary">Primary brand color</p>
<p class="st-text-danger">Error / danger text (also: .st-text-red, .st-text-error)</p>
<p class="st-text-warning">Warning text (also: .st-text-orange)</p>
<p class="st-text-success">Success text (also: .st-text-green)</p>
<p class="st-text-muted">Muted/secondary text</p>

<!-- Background colors -->
<div class="st-bg-primary st-text-white st-p-4">Primary background</div>
<div class="st-bg-danger-light st-text-danger st-p-4">Light danger alert</div>
<div class="st-bg-surface st-p-4">Surface (auto theme-aware)</div>

<!-- Border colors -->
<div class="st-border-primary" style="border: 1px solid;">Primary border</div>
```

### Typography

```html
<!-- Headings (fluid responsive sizing) -->
<h1 class="st-heading-1">Page Title</h1>
<h2 class="st-heading-3">Section Title</h2>

<!-- Font sizes -->
<p class="st-text-xs">Extra small</p>
<p class="st-text-sm">Small</p>
<p class="st-text-body">Base (default)</p>
<p class="st-text-lg">Large</p>
<p class="st-text-2xl">2X Large</p>

<!-- Font weight -->
<span class="st-font-bold">Bold text</span>
<span class="st-font-light">Light text</span>

<!-- Text utilities -->
<p class="st-text-center st-text-uppercase">Centered uppercase</p>
<p class="st-text-truncate">This very long text will be truncated with ellipsis...</p>
```

### Layouts

```html
<!-- Responsive grid -->
<div class="st-grid st-grid-cols-1 st-sm-grid-cols-2 st-md-grid-cols-3 st-lg-grid-cols-4 st-gap-4">
  <div>Card 1</div>
  <div>Card 2</div>
  <div>Card 3</div>
  <div>Card 4</div>
</div>

<!-- Flexbox row -->
<div class="st-flex st-justify-between st-items-center st-gap-4">
  <div>Left</div>
  <div>Right</div>
</div>

<!-- Centered content -->
<div class="st-flex st-justify-center st-items-center" style="min-height: 200px;">
  <p>I'm centered!</p>
</div>

<!-- Container (responsive max-width) -->
<div class="st-container">
  <!-- Content is centered with max-width per breakpoint -->
</div>

<!-- Column spanning -->
<div class="st-grid st-grid-cols-12 st-gap-4">
  <aside class="st-col-span-3">Sidebar</aside>
  <main class="st-col-span-9">Main content</main>
</div>
```

### Spacing

```html
<!-- Padding -->
<div class="st-p-4">Padding all sides (1rem)</div>
<div class="st-px-6 st-py-2">Horizontal 1.5rem, vertical 0.5rem</div>
<div class="st-pt-8">Top padding only (2rem)</div>

<!-- Margin -->
<div class="st-mb-4">Bottom margin 1rem</div>
<div class="st-mx-auto">Centered horizontally</div>
<div class="st-mt-8 st-mb-4">Top 2rem, bottom 1rem</div>
```

### Buttons

```html
<!-- Solid variants -->
<button class="st-btn st-btn-primary">Save</button>
<button class="st-btn st-btn-danger">Delete</button>
<button class="st-btn st-btn-success">Confirm</button>

<!-- Outline & ghost -->
<button class="st-btn st-btn-outline">Cancel</button>
<button class="st-btn st-btn-outline-primary">Edit</button>
<button class="st-btn st-btn-ghost">More options</button>

<!-- Sizes -->
<button class="st-btn st-btn-primary st-btn-sm">Small</button>
<button class="st-btn st-btn-primary">Default</button>
<button class="st-btn st-btn-primary st-btn-lg">Large</button>

<!-- Shapes -->
<button class="st-btn st-btn-primary st-btn-pill">Rounded Pill</button>
<button class="st-btn st-btn-primary st-btn-full">Full Width</button>

<!-- Disabled -->
<button class="st-btn st-btn-primary" disabled>Can't click me</button>

<!-- Button group -->
<div class="st-btn-group">
  <button class="st-btn st-btn-primary">Left</button>
  <button class="st-btn st-btn-primary">Center</button>
  <button class="st-btn st-btn-primary">Right</button>
</div>
```

### Forms

```html
<!-- Basic input -->
<div class="st-form-group">
  <label class="st-label st-label-required">Email</label>
  <input class="st-input" type="email" placeholder="you@example.com" />
  <span class="st-form-helper">We'll never share your email.</span>
</div>

<!-- Input with error -->
<div class="st-form-group">
  <label class="st-label">Password</label>
  <input class="st-input st-input-error" type="password" />
  <span class="st-form-error">Password must be at least 8 characters.</span>
</div>

<!-- Select -->
<div class="st-form-group">
  <label class="st-label">Country</label>
  <select class="st-input">
    <option>United States</option>
    <option>Canada</option>
    <option>United Kingdom</option>
  </select>
</div>

<!-- Textarea -->
<textarea class="st-input" placeholder="Write your message..."></textarea>

<!-- Sizes -->
<input class="st-input st-input-sm" placeholder="Small input" />
<input class="st-input st-input-lg" placeholder="Large input" />

<!-- Checkbox & Radio -->
<label class="st-checkbox"><input type="checkbox" /> Remember me</label>
<label class="st-radio"><input type="radio" name="plan" /> Free</label>
<label class="st-radio"><input type="radio" name="plan" /> Pro</label>

<!-- Inline form -->
<div class="st-form-inline">
  <input class="st-input" placeholder="Search..." style="width: auto;" />
  <button class="st-btn st-btn-primary">Go</button>
</div>
```

### Semantic Layouts

```html
<!-- Stack: vertical rhythm with consistent spacing -->
<div class="st-stack">
  <h2>Title</h2>
  <p>Paragraph</p>
  <button class="st-btn st-btn-primary">Action</button>
</div>

<!-- Cluster: horizontal wrapping group (tags, pills) -->
<div class="st-cluster">
  <span class="st-badge-primary">Tag 1</span>
  <span class="st-badge-secondary">Tag 2</span>
  <span class="st-badge-success">Tag 3</span>
</div>

<!-- Center: max-width + auto margins (ideal for content) -->
<div class="st-center">
  <p>Centered readable content area (max 65ch)</p>
</div>

<!-- Auto-grid: responsive grid that auto-fills columns -->
<div class="st-auto-grid">
  <div>Card 1</div>
  <div>Card 2</div>
  <div>Card 3</div>
</div>

<!-- Sidebar layout: intrinsic two-panel -->
<div class="st-with-sidebar">
  <aside>Sidebar (fixed width)</aside>
  <main>Main content (fills remaining space)</main>
</div>

<!-- Switcher: row → column when space runs out -->
<div class="st-switcher">
  <div>Panel A</div>
  <div>Panel B</div>
  <div>Panel C</div>
</div>

<!-- Reel: horizontal scrolling strip (carousel) -->
<div class="st-reel">
  <img src="1.jpg" />
  <img src="2.jpg" />
  <img src="3.jpg" />
</div>

<!-- Cover: full-viewport section with centered content -->
<div class="st-cover">
  <header>Top</header>
  <div class="st-cover-center">Centered hero content</div>
  <footer>Bottom</footer>
</div>

<!-- Pancake: header/main/footer app shell -->
<div class="st-pancake">
  <header>Header</header>
  <main>Main (grows to fill)</main>
  <footer>Footer</footer>
</div>
```

### Semantic Colors & States

```html
<!-- Alerts: pre-styled contextual messages -->
<div class="st-alert-success">Operation completed successfully.</div>
<div class="st-alert-danger">Something went wrong!</div>
<div class="st-alert-warning">Please review before continuing.</div>
<div class="st-alert-info">Here's some helpful information.</div>

<!-- Badges: solid -->
<span class="st-badge-primary">New</span>
<span class="st-badge-danger">3</span>
<span class="st-badge-success">Active</span>

<!-- Badges: soft (lighter) -->
<span class="st-badge-soft-primary">Draft</span>
<span class="st-badge-soft-danger">Failed</span>
<span class="st-badge-soft-success">Passed</span>

<!-- Status indicators -->
<span class="st-status-online"></span> Online
<span class="st-status-offline"></span> Offline
<span class="st-status-busy"></span> Busy
<span class="st-status-away"></span> Away

<!-- Highlight: inline text emphasis -->
<p>This is <span class="st-highlight">highlighted</span> text.</p>
<p>This is <span class="st-highlight-success">success highlighted</span>.</p>

<!-- Gradient backgrounds -->
<section class="st-gradient-primary st-p-8">Primary → Secondary</section>
<section class="st-gradient-sunset st-p-8">Orange → Pink → Purple</section>
<section class="st-gradient-ocean st-p-8">Cyan → Blue → Indigo</section>

<!-- Surface variants (for cards) -->
<div class="st-surface-raised st-p-4">Raised card</div>
<div class="st-surface-sunken st-p-4">Sunken/recessed area</div>
<div class="st-surface-interactive st-p-4">Clickable card (hover effect)</div>

<!-- Dividers -->
<hr class="st-divider" />
<hr class="st-divider-strong" />
<hr class="st-divider-dashed" />
<span class="st-divider-vertical"></span> <!-- vertical separator -->
```

### Semantic Typography

```html
<!-- Prose: full typographic formatting for long-form content -->
<article class="st-prose">
  <h2>Article Title</h2>
  <p>Paragraphs, lists, links, code blocks — all beautifully formatted.</p>
</article>
<article class="st-prose-sm">Smaller prose</article>
<article class="st-prose-lg">Larger prose</article>

<!-- Display headings: large hero titles -->
<h1 class="st-display-1">Huge Hero Title</h1>
<h1 class="st-display-2">Large Hero Title</h1>
<h1 class="st-display-3">Medium Hero Title</h1>

<!-- Lead: intro paragraph -->
<p class="st-lead">This article explores the fundamentals of design systems.</p>

<!-- Caption: figure/table descriptions -->
<figcaption class="st-caption">Photo by John Doe, 2024</figcaption>

<!-- Overline: small label above headings -->
<span class="st-overline">Featured Article</span>
<h2 class="st-heading-2">The Main Title</h2>
<p class="st-subtitle">A supporting subtitle goes here</p>

<!-- Keyboard keys -->
<p>Press <kbd class="st-kbd">Ctrl</kbd> + <kbd class="st-kbd">C</kbd> to copy.</p>

<!-- Inline code -->
<p>Use the <code class="st-code">useState</code> hook.</p>

<!-- Blockquote -->
<blockquote class="st-blockquote">Design is not just what it looks like.</blockquote>

<!-- List styles -->
<ul class="st-list-check">
  <li>Feature one</li>
  <li>Feature two</li>
  <li>Feature three</li>
</ul>

<!-- Number formatting -->
<span class="st-tabular-nums">1,234,567.89</span>

<!-- Modern text wrapping -->
<h2 class="st-text-balance">A Heading That Wraps Evenly Across Lines</h2>
<p class="st-text-pretty">Paragraph with better line-break decisions.</p>
```

### Shadows

```html
<!-- Elevation levels -->
<div class="st-p-4 st-bg-elevated st-shadow-sm">Subtle shadow</div>
<div class="st-p-4 st-bg-elevated st-shadow">Default shadow</div>
<div class="st-p-4 st-bg-elevated st-shadow-md">Medium shadow</div>
<div class="st-p-4 st-bg-elevated st-shadow-lg">Large shadow</div>
<div class="st-p-4 st-bg-elevated st-shadow-xl">Extra-large shadow</div>

<!-- Colored shadows (glow effect) -->
<button class="st-btn st-btn-primary st-shadow-primary">Glowing button</button>

<!-- Inner shadow -->
<div class="st-p-4 st-shadow-inner">Inset shadow</div>
```

### Animations

```html
<!-- Enter animations -->
<div class="st-animate-fade-in">Fades in on load</div>
<div class="st-animate-slide-up">Slides up on load</div>
<div class="st-animate-scale-in">Scales in on load</div>

<!-- Continuous animations -->
<span class="st-animate-spin">⟳</span>     <!-- Loading spinner -->
<div class="st-animate-pulse">Loading...</div>  <!-- Skeleton loader -->
<span class="st-animate-bounce">↓</span>   <!-- Scroll indicator -->

<!-- Hover effects (pair with transition class) -->
<div class="st-p-4 st-bg-elevated st-shadow st-transition-transform st-hover-lift">
  Lifts on hover
</div>
<button class="st-btn st-btn-primary st-transition-transform st-hover-grow">
  Grows on hover
</button>

<!-- Transition utilities -->
<button class="st-btn st-btn-outline st-transition-colors">Smooth color change</button>
<div class="st-shadow-sm st-transition-shadow">Shadow transition on interaction</div>
```

> **Accessibility:** All animations automatically disable when the user has `prefers-reduced-motion: reduce` enabled in their OS.

### Design Tokens (JS)

For programmatic access in React, Vue, Angular, or any JS code:

```bash
npm install @stylio/tokens
```

```js
const { colors, spacing, typography, breakpoints } = require('@stylio/tokens');

// Use in JS/TS
console.log(colors.primary);      // '#2563eb'
console.log(colors.danger);       // '#dc2626'
console.log(spacing[4]);          // '1rem'
console.log(breakpoints.md);      // '768px'
console.log(typography.fontWeight.bold); // 700
```

```js
// ESM import
import { colors, spacing } from '@stylio/tokens';
```

---

## Customization

Override any CSS variable to match your brand:

```css
:root {
  --st-color-primary: #your-brand-color;
  --st-color-secondary: #your-secondary;
  --st-color-accent: #your-accent;
  --st-font-family: 'Your Font', sans-serif;
  --st-border-radius: 0.5rem;
}
```

### Scoped Overrides

You can scope variable overrides to specific sections:

```css
.admin-panel {
  --st-color-primary: #9333ea;
  --st-bg-surface: #faf5ff;
}
```

### Dark Theme Customization

```css
.theme-dark {
  --st-color-primary: #60a5fa; /* lighter blue for dark backgrounds */
  --st-bg: #0a0a0a;
}
```

---

## Will Stylio Break My Existing App?

**No.** Stylio is designed to be 100% safe to add to any existing project:

- **Dual-class system** — use `st-` prefixed classes for guaranteed isolation, or unprefixed for natural names
- **Base styles use `@layer`** — element-level styles (headings, links, inputs, etc.) are wrapped in `@layer stylio.base`, meaning any existing CSS in your project automatically takes priority
- **No layout changes** — no `box-sizing` reset, no `margin: 0` on body, no `display: block` on images, no `width: 100%` on tables
- **Appearance only** — base styles only enhance fonts, colors, borders, and interactions
- Utility classes require explicit class names to activate
- No `!important` used anywhere
- Low specificity — easy to override with your existing styles
- No JavaScript runtime — pure CSS, zero side effects

### How @layer Ensures Safety

```css
/* Stylio ships this (inside @layer — lowest priority): */
@layer stylio.base {
  a { color: var(--st-text-link); }
}

/* Your app writes this (no @layer — higher priority automatically): */
a { color: green; }
/* ✅ Your green wins. No specificity fight. */
```

---

## Development

```bash
# Install dependencies (pnpm recommended, npm also works)
pnpm install
# or
npm install

# Build all packages (uses Turborepo)
pnpm build
# or
npm run build

# Build a single package
cd packages/core && npx vite build

# Run demo locally
cd demo && npx vite
```

### Project Structure

```
stylio/
├── packages/
│   ├── core/          # Variables, themes, base, typography, buttons, forms, accessibility, semantic typography
│   ├── layouts/       # Grid, flexbox, containers, spacing, borders, sizing, semantic layouts
│   ├── colors/        # Text, background, border colors, shadows, hover states, semantic states
│   ├── animations/    # Transitions, keyframe animations, easter eggs
│   └── tokens/        # Design tokens as JS/JSON (CJS + ESM)
├── shared/            # Shared SCSS mixins (dual-class system)
├── demo/              # Demo page showcasing all components
├── docs/              # Comprehensive usage guide
└── turbo.json         # Turborepo build config
```

### Requirements

- Node.js >= 18
- pnpm 9+ (recommended) or npm

## License

MIT