# Black and lime theme audit

## Migration priorities

1. **Shared palette and theme modes.** `src/styles/tokens.css` drives Tailwind utilities and CSS components. Update its dark palette first and keep the existing light preference with neutral surfaces and a deep lime foreground. Give primary actions their own fill and label tokens so the same buttons stay readable in both modes. The unused TypeScript palette in `src/lib/design-tokens.ts` duplicates CSS. Keep literal colors in TypeScript only where browser metadata and standalone appointment HTML require them.
2. **Dashboard shell and route styles.** `dashboard.css` defines a separate violet alias and hardcodes navigation, toolbar, and CTA colors. Overview, Services, Expertise, and Contact inherit that alias and add local tints, overlays, and gradients. Use shared tokens for these surfaces and keep a visible marker on the current navigation item.
3. **Component states and standalone views.** Review shared buttons, link and focus styles, the project lightbox, assistant and appointment controls, and loading indicators. Remove large accent washes and pointer-following card glows. Keep status text, existing motion behavior, artwork, and third-party marks. The résumé uses a document palette for its printable sheet.
4. **Verification.** Check each route in both modes at desktop, tablet, and phone widths. Exercise actions, keyboard focus, the drawer, tooltips and dialogs, filters, the project lightbox, and assistant controls. Confirm that theme preferences survive reload and scan the source for old palette values.

## Palette and contrast

The dark mode uses the requested palette. Light mode uses neutral surfaces and `#3F6212` for accent text and focus outlines. Primary actions share `#84CC16` and `#A3E635` fills with `#09090B` labels in both modes.

Across the shared surfaces, the minimum contrast for secondary text is 6.63:1 in dark mode and 7.31:1 in light mode. Primary action labels measure 10.07:1 at rest and 13.19:1 on hover. The source scan found the previous accent values only in preserved technology marks.

## Verification results

`npm run lint` and `npm run build` passed. Chromium rendered all 21 portfolio routes, including detail pages and the résumé, in both themes at 320, 390, 820, and 1440 CSS pixels. Browser checks covered keyboard focus, navigation, theme persistence, project filters and the lightbox, the workflow tooltip and dialog, and both assistant interfaces. Normal and reduced-motion checks covered card hover and skeleton loading. Appointment checks stopped at the local fallback page.
