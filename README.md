# DSP Shared UI

Shared visual components and utilities for ONTH Tampermonkey scripts and small internal pages. Version 2.2 introduces the Night Operations theme while keeping the existing public classes and JavaScript helpers backward compatible.

## Tampermonkey

```js
// @require https://cdn.jsdelivr.net/gh/onth-bot/dsp-shared-ui@main/dsp-ui-core.js
```

Call `DSP_UI.injectTheme()` before rendering shared components. Existing `.dsp-*` classes, `DSP_UI.dsp`, formatting helpers, score rings, toasts, panels, dragging, and scroll reveal remain available.

## Theme foundation

- Barlow for interface and data text
- Bebas Neue for display headings
- Deep navy surfaces with layered elevation and subtle grid texture
- Bright cyan reserved for brand emphasis and major section cues
- Electric blue reserved for interaction, focus, and active state
- Green, amber, and red reserved for metric and status meaning
- Visible keyboard focus and reduced-motion support

Open `preview.html` locally to review representative components after changing the core.
