# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Corporate website for Ontra Labs — a single-page React application originally generated from a Figma Make design. It is a static marketing site with sections: Hero, Intro, WhoWeAre, MissionVisionPurpose, Capabilities, VeterinarySolutions, AIFieldIntelligence, Process, Work, Testimonials, Insights, and Footer, plus a SplashScreen and MenuOverlay.

## Commands

- `npm install` — install dependencies
- `npm run dev` — start Vite dev server
- `npm run build` — production build

There are no tests or linting configured.

## Architecture

**Stack:** React 18 + TypeScript + Vite + Tailwind CSS v4 + shadcn/ui components

**Path alias:** `@` resolves to `src/` (configured in `vite.config.ts`)

**Entry flow:** `index.html` → `src/main.tsx` → `src/app/App.tsx`

**Component structure:**
- `src/app/App.tsx` — root component, manages splash screen and menu overlay state, renders all page sections in order
- `src/app/components/` — page section components (Hero, Footer, etc.)
- `src/app/components/ui/` — shadcn/ui primitives (button, card, dialog, etc.) — do not modify these directly
- `src/app/components/figma/ImageWithFallback.tsx` — image component from Figma Make codegen

**Styling:**
- `src/styles/index.css` — imports fonts, Tailwind, and theme
- `src/styles/theme.css` — CSS custom properties for the design system (light/dark mode tokens mapped to Tailwind theme via `@theme inline`)
- `src/styles/fonts.css` — Inter (body) and IBM Plex Mono (monospace) from Google Fonts
- Custom brand colors use `--ontra-*` CSS variables defined in `theme.css` (orange `#FF7B3D`, yellow `#FFB800`, etc.)
- Utility function `cn()` in `src/app/components/ui/utils.ts` merges Tailwind classes with `clsx` + `tailwind-merge`

**Vite config notes:**
- Both React and Tailwind plugins are required (do not remove either)
- Raw asset imports supported for `.svg` and `.csv` only — never add `.css`, `.tsx`, or `.ts` to `assetsInclude`
