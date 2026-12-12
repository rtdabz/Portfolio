# Portfolio loading audit

## Findings and implementation order

Each page already had a loading file. No module imported the Overview loader directly. The root loading boundary could be used while a deeper boundary was unavailable. Projects and Services also had list boundaries above their detail pages. A cached or prerendered navigation may skip the fallback altogether.

| Priority | Area | Original mismatch and planned fix |
| --- | --- | --- |
| 1 | Route isolation | Scope Overview, Projects archive and Services list to their own URL-neutral route groups. Keep the shared shell and all public paths. |
| 1 | Projects | Replace generic tiles with the actual filter segments, counts, carousel controls, responsive 1/2/3 card track, 16:9 visuals, metadata, tags, actions and dots. Restore the separate GitHub section and its deferred state. |
| 1 | Project details and case study | Use the selected project card. Give the POS study its own title, screenshot, caption, analysis grids, workflow and status. |
| 1 | Journey | Replace three flat blocks with the perspective gallery, controls, milestone copy, collapsed details, learning themes and credentials link. |
| 1 | Contact and floating assistant | Match each header, welcome layout, prompt grid, scroll area and composer. Keep direct channels on Contact and a working close control in the popup. |
| 2 | Services | Use the introductory header, equal-height service cards and responsive inquiry banner. Match detail checklists and tool chips. Only project-linked services have an image. |
| 2 | Expertise | Keep the asymmetric grid and size tool chips by label. Render each task and the workflow trigger where present. |
| 2 | Credentials | Match heading-first mobile order, photo caption, education card and involvement panel with résumé link. |
| 2 | About | Match the real story paragraphs, interests, footer links and container breakpoint. |
| 2 | Résumé | Replace generic columns with a responsive toolbar, portrait, sidebar sections, profile and project timeline. |
| 2 | Testimonials | Reflect the single feedback invitation and both actions. There are no published reviews. |
| 3 | Overview | Retain the introduction, tool strip and six dedicated tiles. Share typography and animation primitives. |

## Regression checks

- Check cold and cached navigations in both directions, including detail routes. Never add a delay to production to force a loader.
- Compare pending and resolved layouts at phone, tablet and desktop widths. Check Projects around 720 and 1300 px and the short-height Contact layout.
- Check reduced motion, noninteractive placeholders, one loading status per page and the transition to real controls.
- Keep image, gallery and GitHub loading tied to their independent work. No route loader should wait for those assets.

## Verification after implementation

- Next.js production build, TypeScript and ESLint passed. Public URLs are unchanged.
- Compared the rendered loaders with production pages in separate Chromium documents at 320, 390, 900 and 1440 px with reduced motion. Covered all 13 page templates. Also checked Projects at 719, 720, 1299 and 1300 px and covered the other project and service slugs in that run.
- No horizontal overflow appeared in the measured main elements. The archive height differed by 2–3 px with GitHub data pending. Overview, About, Contact, Services, Expertise and Testimonials matched at all four primary widths. The largest remaining difference was 44 px across the 4860 px case study at 320 px. The résumé differed by 15 px at 390 px.
- Production sidebar navigation completed without page errors. A pending visit to Projects announced “Loading projects”. Prefetched routes could resolve immediately. Script delays in the test browser confirmed that the assistant and image gallery placeholders cleared when their interactive components loaded.
- These are layout comparisons, not field measurements of cumulative layout shift. The GitHub request was held pending during comparison. No delays were added to the application.
