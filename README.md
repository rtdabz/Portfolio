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

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
