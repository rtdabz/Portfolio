This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Chatbot email delivery

Set these server-side variables in `.env.local` for local testing and in the target Vercel environment before deploying.

| Variable | Value |
| --- | --- |
| `CONTACT_EMAIL` | Recipient inbox, `daduborichie.13@gmail.com` for this portfolio. |
| `RESEND_API_KEY` | A Resend API key with Full access for sending and reading delivery status. |
| `CONTACT_FROM_EMAIL` | Sender address on a verified Resend domain, such as `Portfolio <contact@example.com>`. If omitted, Resend's test sender can only send to the address associated with the Resend account. |

Redeploy after changing Vercel environment variables. In the chatbot, start an inquiry, fill in the details using a visitor address you control, and select **Confirm & Send**. Check the recipient inbox and use **Reply** to confirm that the visitor address is selected. The chatbot confirms delivery after Resend reports that the recipient's mail server accepted the email. If confirmation is still pending, confirm the same draft again to check its status. Resend deduplicates identical inquiries for 24 hours. The basic submission rate limit runs per Vercel function instance.

## Mobile performance

The November 28–29, 2026 audit addressed these bottlenecks:

| Priority | Finding | Change |
| --- | --- | --- |
| High | Hero content started hidden until JavaScript and entrance animations completed. The portrait's blur placeholder could also delay its final paint. | Render hero text and portrait immediately, without the blur placeholder; retain button interactions and desktop parallax. |
| High | Both featured carousels advanced every five seconds even thousands of pixels off screen. | Pause outside the viewport, in background tabs, during touch, and while keyboard focus is inside. Slide changes no longer wait for the previous exit animation. |
| High | Project links added a deliberate 1.15-second redirect delay. | Use native links without the redirect overlay or timer. |
| Medium | GitHub activity and hidden chat/gallery interfaces loaded at startup. | Load GitHub within 400px of the viewport and load chat/gallery interfaces on first use. Preserve chat history after closing. |
| Medium | Typewriter text and duplicated technology marquees updated continuously on touch devices. | Show static text and wrapped tags on touch devices. Pause desktop decorations when hidden. |
| Medium | Theme changes interpolated an inherited palette across the entire page. | Skip full-page palette interpolation on touch devices. |
| Medium | Navigation watched all DOM mutations and scheduled redundant scroll updates. | Observe the server-rendered sections directly, batch boundary checks per frame, and update the header only when its scroll threshold changes. |

The starting checkout and final combined source snapshot were compared with Lighthouse 13.6.0's default mobile performance configuration, with one baseline and one final run. These are lab measurements, not production field data:

| Metric | Before | After |
| --- | ---: | ---: |
| Performance score | 69 | 88 |
| Largest Contentful Paint | 3.9 s | 1.0 s |
| Total Blocking Time | 800 ms | 460 ms |
| Initial layout shift | 0.012 | 0 |

Separate Chrome Pixel 5 emulation with 4x CPU throttling confirmed that offscreen carousels remain on their first slide, GitHub makes no initial request, and touch devices have no animated marquee tracks. Local chatbot replies now use a 100–250ms typing indicator, with no artificial delay for reduced motion. An intercepted project destination was requested 12ms after its link's click event.

To check future changes, run `npm run build` and `npm run start`, then use Chrome DevTools Lighthouse in mobile mode. Check menu navigation, horizontal swipes, rapid pagination, gallery closing/focus restoration, chat reopening, contact form steps, and project filters. Check 320px, 393px, 768px, desktop, and reduced-motion layouts. Do not benchmark the development server. Remaining JavaScript hydration still contributes blocking time; real-device testing and a deployed-site audit remain useful.

Validation passed production build, lint, TypeScript, 31 focused browser checks, and five additional smoke checks against the combined source. Isolated checkouts avoided collisions with concurrent appointment-feature edits. An earlier performance-only snapshot scored 90; the final measurements above include the appointment changes that had landed by the final source snapshot. Appointment email delivery and booking flows were outside this performance audit.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
