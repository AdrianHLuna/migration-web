---
description: Step-by-step workflow for migrating a Next.js Bootstrap template to Tailwind.
---

# Migration Workflow

This workflow ensures a structured, component-by-component approach to migrating massive UI codebases to Tailwind without breaking the project's layout or exceeding token/memory limits.

## Step 1: Base Configuration
1. Initialize the target project with Tailwind config (if not done).
2. Configure `globals.css` with necessary base colors (`theme` variables) to match the original design.
3. Remove all imports to Bootstrap and original large CSS files from the layout.

## Step 2: Global Layout & Assets
1. Migrate global assets (`favicon.ico`, `images` folder, fonts) from the source to the target `public` directory.
2. Translate `layout.jsx` into `layout.tsx` using `next/font/google` and native metadata conventions.

## Step 3: Shared Components
Migrate shared UI components before route pages:
1. Re-implement **Header/Navbar**. Convert grids, flexbox, and search/mobile menu toggles to React state + Tailwind classes.
2. Re-implement **Footer**.

## Step 4: Page Migration (Component by Component)
For the target page (e.g., `Home`):
1. Create placeholder empty components for all sections in the page (e.g., `Hero`, `Features`, `About`).
2. Migrate ONE component at a time:
   - Copy JSX.
   - Map all Bootstrap classes to Tailwind (consult `bootstrap-to-tailwind` skill).
   - Abstract huge custom CSS `.classes` into utility combinations.
   - Adjust image paths and Next.js `<Image>` attributes.
3. Test the rendered UI locally to verify spacing and layout.

## Step 5: Iteration & Polish
1. Fix any visual inconsistencies resulting from the 1:1 CSS removal.
2. Handle complex behaviors like carousels using headless Tailwind integrations or modern React slider libraries without external CSS.
