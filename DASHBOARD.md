# Portfolio dashboard plan

The current homepage mounts seven sections in sequence. The root layout adds a scrolling header and footer to every route. Projects already has a filterable archive and a case study. The résumé, assistant, GitHub activity, contact links and perspective gallery have independent components.

## Priorities

1. Replace the shared header and footer with persistent profile navigation, a compact mobile drawer and a workspace toolbar. Use Next.js links and static App Router pages for history, reloads and deep links. Translate old homepage fragments. Keep the theme, motion and chat providers mounted.
2. Replace the scrolling homepage with a concise introduction, selected work with direct project links, services, tools and links into academic and journey content. Retain all ten projects and the existing detail, filter, image and résumé interactions.
3. Group the existing tools by capability. Retain the gallery, learning milestones, GitHub activity and direct contact channels. Use only documented academic information and show an empty state for unpublished feedback.
4. Verify the production build, lint, keyboard navigation, history, responsive widths, both themes, reduced motion, project browsing, gallery, assistant and contact links. Avoid sending real messages or booking appointments.

## Implementation and checks

The shell in `src/components/dashboard/Shell.tsx` owns the navigation, legacy fragment mapping and persistent toolbar. Below 1051 CSS pixels the same menu opens in a native modal dialog. New visitors start in dark mode. The theme switch stores an explicit choice.

The overview reads featured projects with a `dashboardSummary` from `src/data/projects.ts`. The archive keeps both current and previous work. The existing rice and feeds case study takes precedence over the shared featured project page. GitHub activity lives below the archive. Credentials combines the biography, education, capstone defense and academic involvement. Testimonials has an empty state until attributable feedback is available.

To repeat the checks, run `npm run lint`, `npm run build` and `npm start`. In Chromium, check each route at 320, 390, 820, 1051 and 1440 pixels with reduced motion enabled. Confirm the active item, keyboard focus, drawer dismissal and absence of horizontal overflow. With normal motion, test the gallery pause button, arrows, details, image preview and Escape. Follow all three featured links and use browser history, change project filters, open GitHub activity, switch themes, reload and check the résumé PDF and print layout. Stop the assistant inquiry at review to avoid sending an email.

## Refinement review and priorities

1. **Navigation and contact.** The shell renders the profile, navigation and social links twice, including the hidden drawer. Mount one menu at a time with the existing media query hook. Retain the native dialog, active links and current rail width. Remove the clock, emphasize the résumé, retain the working assistant and theme switch, and add a direct collaboration card.
2. **Services and evidence.** Static rows and six short summaries give visitors no individual service destination. Share service records between overview, index and detail pages. Explain limits and connect actual work where documented. Keep the categorized expertise view, résumé, project data and 3D gallery. Leave unpublished feedback clearly identified.
3. **Identity and scanning.** The landscape is unrelated to the work. Use Richie's existing portrait and a link to his capstone. Improve thumbnail proportions, project copy hierarchy, action cues, technology labels and supporting text on the lower cards. Keep each project row a single link.
4. **Validation.** Check viewport widths, keyboard and reduced motion, route history, assistant, archive, image gallery, links, assets and browser errors against the production build.

## Services composition review

1. **Give the grid a clear beginning and end.** The page heading is hidden and the standalone contact link has no context. Add a visible introduction and finish with a full-width, violet-tinted contact banner.
2. **Align the six services.** The shared grid sizes rows independently and long names push descriptions down. Reuse the existing tiles, links and hover states. Align each icon with its heading, equalize desktop and tablet rows, and anchor each scope action at the bottom. Keep mobile cards content-sized.
3. **Clarify scope.** The existing service routes already explain tasks and link to work or IT practice. Name the relevant tools on each route and retain contact actions. Keep the shared navigation and other dashboard pages unchanged.
4. **Check responsive behavior.** Verify three, two and one column layouts, heading wraps, equal heights, keyboard navigation, all six scope links and the contact destination.

## About Me review and priorities

1. **Personal focus.** The card leads with capstone responsibilities and billing work. Use a short first-person introduction and one paragraph about how Richie learns. Keep backend responsibilities in the existing TCCSched project record.
2. **Clear destination.** The card heading leads to Credentials and the action leads to Contact. Point both to a dedicated About page with the full personal story. Route the old About bookmark there too.
3. **Readable layout.** Keep the existing card, icon and grid. Use the full page for the longer discussion of networking, administration and AI tools. Avoid duplicating the tool strip with more badges.
4. **Verification.** Check the card size, keyboard navigation, browser history, mobile layout and the pinned project link.
