# Portfolio background audit

## Implementation priorities

1. **Keep lighting behind the content.** The dashboard shell already provides a shared workspace, and cards, screenshots, navigation, and the assistant have their own surfaces. Place the effect behind the workspace content. The Projects archive and Rice & Feeds case study currently paint an opaque page background over that area. Let the shared lighting show around their existing panels.
2. **Match the treatment to the route.** Use slow, uneven drift on Overview, Journey, and About. Place static gradients near the visible headers of Projects, Services, Expertise, Credentials, and Testimonials. Keep the assistant lighting in its header and the résumé sheet flat.
3. **Keep animation inexpensive and optional.** Use one clipped layer with CSS gradients and animate only transforms and opacity. Reuse the existing document visibility hook and Motion viewport detection to pause offscreen or hidden effects. Use a single moving shape on phones and a static composition for reduced motion in both themes.
4. **Verify the real layouts.** Check every route at desktop, tablet, and phone widths. Compare contrast and layout, exercise navigation and overlays, and profile the moving layers under CPU throttling.

## Follow-up review

1. The wide gradients drift behind opaque panels, especially on About. Move that light toward the open header area and give the moving layer a fine arc with a few points so its motion is visible in the margins.
2. Keep the accents on the existing layer and fade them toward the edges. Check the composition at narrow widths, including the static reduced-motion version.
3. Opaque panels hid much of the original lighting. Concentrate lime in the open space above the cards and carry a subtle lime border along the sticky toolbar so the accent stays visible while scrolling.
4. Light mode diluted the deep green twice, leaving a gray cast. Use bright lime for the lighting, primary lime for the toolbar and navigation tints, and deep green for readable links and focus outlines.

## Verification results

- The production build and lint passed. Chromium rendered all 21 portfolio routes in both themes at 320, 390, 820, and 1440 CSS pixels. The decorative layer left page dimensions unchanged in those checks.
- Checked reduced motion, hidden-tab and offscreen pausing, the mobile menu, project lightbox, workflow dialog, and the Overview contact link. At two points in the drift, secondary text measured 4.98:1 and 4.72:1 against the brightest sampled pixels of the dark Overview background.
- A steady-state run in Chromium mobile emulation with 4× CPU throttling recorded a 95th-percentile frame interval of 16.8 ms and zero layout operations over 120 sampled frames.
