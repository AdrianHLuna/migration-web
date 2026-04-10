---
name: Bootstrap to Tailwind Migration
description: A set of strict rules and mappings for converting Bootstrap and Vanilla CSS properties to Tailwind CSS utility classes.
---

# Bootstrap to Tailwind Migration Skill

When working on migrating a codebase from Bootstrap or Vanilla CSS to Tailwind CSS, you MUST follow these guidelines to ensure consistency, eliminate native CSS, and leverage Tailwind effectively.

## 1. Eliminate Native CSS
- **Rule of Thumb:** Never import separate `.css` files into components (e.g., `import './main.css'`). 
- **Complex Classes:** Convert custom CSS classes (e.g., `.intro-section`, `.theme-btn`) directly to inline Tailwind classes if they are structural (padding, margin, typography).
- **Pseudo-elements:** For `::before` or `::after`, use Tailwind's pseudo-element modifiers: `before:content-[''] before:absolute before:w-full...` etc.

## 2. Layout & Grid Mappings
Always try to use standard Tailwind Flex or Grid systems over Bootstrap's column logic.

**Flex Conversions:**
- `row` &rarr; `flex flex-wrap -mx-4` OR better, `grid grid-cols-1 md:grid-cols-12 gap-6`
- `d-flex` &rarr; `flex`
- `align-items-center` &rarr; `items-center`
- `justify-content-center` &rarr; `justify-center`
- `justify-content-between` &rarr; `justify-between`

**Column Conversions (assuming 12-column Grid approach):**
- `col-12` &rarr; `col-span-12` (or `w-full`)
- `col-md-6` &rarr; `md:col-span-6` (or `md:w-1/2`)
- `col-xl-7` &rarr; `xl:col-span-7` (or `xl:w-7/12`)
- `col-lg-4` &rarr; `lg:col-span-4` (or `lg:w-1/3`)

**Visibility:**
- `d-none` &rarr; `hidden`
- `d-md-block` &rarr; `md:block`
- `d-lg-flex` &rarr; `lg:flex`

## 3. Icons
- If the original project used `bootstrap-icons` (e.g., `bi bi-search`), replace them with `lucide-react` components if available, or raw SVGs. Do not import `bootstrap-icons.css`.

## 4. Typography
- `text-center` &rarr; `text-center`
- `fw-medium` &rarr; `font-medium`
- `fw-bold` &rarr; `font-bold`
- `fs-1`, `fs-2`, etc. &rarr; `text-4xl`, `text-3xl`, mapping to appropriate `text-[size]` utilities.

## 5. Animations
- Replace `wow fadeInUp` combinations with Tailwind animations (`animate-fade-in-up`, if configured in `tailwind.config.ts`, or using arbitrary values like `animate-[fadeInUp_1s_ease-in-out]`) or `framer-motion` for complex scroll-triggered effects.
