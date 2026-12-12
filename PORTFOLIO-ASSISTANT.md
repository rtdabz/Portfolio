# Contact workspace

## Review and implementation order

1. **Correctness and trust.** Contact currently opens a floating widget from a static card. The shared ChatProvider calls a local weighted phrase matcher. The server handles inquiries and appointments, with scheduling disabled. No model client, chat endpoint or provider configuration was found. Label replies as rule-based and fix missing services, stale project coverage and missing Facebook and WhatsApp links first.
2. **One conversation.** Keep the server page inside Shell. Mount a client workspace backed by the existing provider, ChatMessages, ChatInput and inquiry controls. Show the floating launcher at the bottom right. Hide both the launcher and overlay on Contact, where the full assistant is embedded. Preserve the shared in-memory transcript across navigation. Guard pending turns and clear drafts and timers on reset.
3. **Usability.** Keep the header and composer outside the scrolling log. Fit the visual viewport, expose direct contact shortcuts, show suggested questions and timestamps, and respect reduced motion.
4. **Verification.** Exercise each suggestion, named projects, unsupported questions, direct destinations, pending reset, multiline input, inquiry validation, navigation and small screens. Check browser errors and run lint and TypeScript.

## Enabling model responses later

The temporary matcher runs locally. No subscription or provider key is required. Adding a key alone will not enable AI.

Choose a provider and model after reviewing cost and data retention. Add a Next.js POST route under src/app/api/chat with a server-only provider client and deployment secrets (never NEXT_PUBLIC_). Limit request size, history, rate and output length. Send only public portfolio facts and the minimum necessary question context. Exclude inquiry drafts, appointment tokens and private messages. Require grounded answers, explicit uncertainty and links selected from portfolio data.

Call that route from the shared provider for ordinary questions. Keep contact and scheduling actions deterministic. Abort pending requests on reset, handle timeouts and quota errors, and explicitly label any fallback to local answers. Verify unsupported claims, malicious input, privacy and failure paths before enabling a model status indicator.
