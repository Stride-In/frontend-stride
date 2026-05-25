# Frontend Design Matching Skill

## When to Use

Use this skill when converting a screenshot, Figma design, mockup, or reference UI into frontend code.

## Goal

Create a frontend implementation that visually matches the provided design as closely as possible while still producing production-grade, functional, visually striking, and cohesive code.

## Inputs Needed

- Design screenshot or Figma link
- Target viewport sizes
- Assets: logo, images, icons, fonts
- Preferred stack: React, Vue, Next.js, Vite, Tailwind, CSS modules, etc.

## Design Thinking

Before coding, understand the context and commit to a bold aesthetic direction:

- Purpose: What problem does this interface solve? Who uses it?
- Tone: Pick a clear direction, such as brutally minimal, maximalist chaos, retro-futuristic, organic/natural, luxury/refined, playful/toy-like, editorial/magazine, brutalist/raw, art deco/geometric, soft/pastel, industrial/utilitarian, or another specific aesthetic that fits the product.
- Constraints: Identify technical requirements, framework limits, performance requirements, and accessibility needs.
- Differentiation: Decide what makes the interface unforgettable. Define the one thing someone will remember.

Choose a clear conceptual direction and execute it with precision. Bold maximalism and refined minimalism both work; the key is intentionality, not intensity.

## Workflow

1. Inspect the design carefully.
2. Identify layout structure:
   - page sections
   - grid/column system
   - spacing scale
   - typography hierarchy
   - colors
   - repeated components
3. Define the aesthetic direction and interaction mood before coding.
4. Implement the UI using the project's existing stack.
5. Use provided assets before placeholders.
6. Run the app locally.
7. Capture screenshots at relevant viewport sizes.
8. Compare implementation against the reference.
9. Adjust spacing, sizing, colors, typography, assets, and responsive behavior.
10. Repeat until the result is visually close.

## Visual Matching Rules

- Match layout first, then typography, then colors, then fine details.
- Preserve exact alignment and spacing wherever visible.
- Avoid inventing extra decorations when matching an existing design.
- Avoid changing the design direction.
- Do not simplify complex UI unless explicitly asked.
- Use real assets from the design when available.
- Match implementation complexity to the aesthetic vision.
- Maximalist designs need elaborate code with extensive animations and effects.
- Minimalist or refined designs need restraint, precision, spacing discipline, typography care, and subtle details.

## Project UI Consistency Rules

- All regular app pages that show top navigation must use the shared `Navbar` component from `src/components/layout/Navbar.tsx`.
- Do not create page-specific/custom navbar or header variants for regular app pages, even when matching a screenshot. Match the screenshot within the shared `Navbar` component or adjust the shared component carefully so every page stays aligned.
- Auth-only full-screen pages may omit the navbar when the reference design intentionally has no top navigation.
- Keep navbar position, height, logo placement, nav item spacing, search area, and auth/account actions consistent across Home, Find Mentor, Mentor Profile, and future regular pages.

## Frontend Aesthetics Guidelines

Focus on:

- Typography: Choose fonts that are beautiful, unique, and interesting. Avoid generic fonts like Arial and Inter unless the existing design or product system requires them. Prefer distinctive display fonts paired with refined body fonts.
- Color and theme: Commit to a cohesive aesthetic. Use CSS variables for consistency. Dominant colors with sharp accents are usually stronger than timid, evenly distributed palettes.
- Motion: Use animations for effects and micro-interactions. Prioritize CSS-only solutions for HTML. Use a motion library for React when available. Favor high-impact moments such as one well-orchestrated page load with staggered reveals over scattered micro-interactions.
- Spatial composition: Use unexpected layouts when appropriate, including asymmetry, overlap, diagonal flow, grid-breaking elements, generous negative space, or controlled density.
- Backgrounds and visual details: Create atmosphere and depth instead of defaulting to solid colors. Use contextual effects and textures that support the aesthetic, such as gradient meshes, noise textures, geometric patterns, layered transparencies, dramatic shadows, decorative borders, custom cursors, or grain overlays.

Avoid generic AI-generated aesthetics:

- Overused font families such as Inter, Roboto, Arial, or default system fonts unless they are required by the source design.
- Cliched color schemes, especially purple gradients on white backgrounds.
- Predictable layouts and cookie-cutter component patterns.
- Design choices that lack context-specific character.

Interpret creatively and make unexpected choices that feel genuinely designed for the context. Vary between light and dark themes, fonts, and aesthetics. Never converge on the same visual choices across generations.

## Responsive Rules

- If mobile and desktop designs exist, implement both.
- If only one viewport is provided, infer the other carefully.
- Test common widths: 390px, 768px, 1024px, 1440px.
- Ensure no text overlaps, clips, or escapes its container.

## Code Quality Rules

- Implement working code in the project's existing frontend stack.
- Keep the result production-grade and functional.
- Make the interface cohesive with a clear aesthetic point of view.
- Refine details carefully: spacing, alignment, typography, color, icon sizing, asset quality, hover states, focus states, loading states, and responsive behavior.
- Use real assets and design-provided content whenever available.
- Avoid placeholder content unless the user explicitly permits it or no real content is available.

## Verification Checklist

Before final response:

- [ ] App runs without errors.
- [ ] Desktop screenshot checked.
- [ ] Mobile screenshot checked.
- [ ] Layout matches reference.
- [ ] Colors are close.
- [ ] Font sizes and weights are close.
- [ ] Spacing and alignment are close.
- [ ] No obvious placeholder content remains.
- [ ] No broken images or icons.
