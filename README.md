# Dark Mode Toggle

React dark mode toggle built from `UIFeatureDesign.md`.

## Features

- Toggle switch with sun/moon icon and tooltip (top-right header)
- Theme state via React Context (`useContext`)
- Preference persisted to `localStorage`, restored on reload
- Smooth `0.3s ease-in-out` theme transition
- Accessible: `role="switch"`, `aria-label`, keyboard focusable, contrast >= 4.5:1

## Run

```bash
npm install
npm run dev
```

## Issue map

| Issue | Area |
|-------|------|
| #1 | Toggle component (icon + tooltip + placement) |
| #2 | Theme context state |
| #3 | localStorage persistence |
| #4 | Light/dark themes + transition |
| #5 | Accessibility |
