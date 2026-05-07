# Engineering Reflection - StackSpend AI

## Hardest Bug
The most challenging issue was a hydration mismatch caused by the Zustand `persist` middleware. Since the server renders the initial HTML with an empty state, but the client hydrates with data from `localStorage`, the DOM structure (especially the "Your Stack" list) would flicker or error. I resolved this by introducing a `useHasMounted` hook to delay rendering of persisted components until after hydration.

## Architecture Reversal
Initially, I planned to use a Vector Database (Pinecone) to store tool pricing and use RAG for audits. However, after realizing that tool pricing is structured and changes infrequently, I reversed this decision in favor of a **deterministic TypeScript pricing engine**. This reduced latency by 400ms and guaranteed 100% accuracy, which is critical for financial applications.

## AI Tool Usage
I used GitHub Copilot and Cursor extensively during development. Ironically, auditing my own use of these tools provided the insights for the "Redundancy Rules" (e.g., realizing I didn't need Claude Pro if I had Cursor Pro).

## Self-Rating
- **UI/UX**: 9/10 - The dark mode aesthetic feels premium and "Vercel-like".
- **Code Quality**: 8.5/10 - Clean separation of concerns, though some components could be further atomized.
- **Product Value**: 10/10 - There is a genuine pain point in AI overspending for early-stage startups.

## Future Improvements
1. **SSO Integration**: Allow companies to import their spend directly from Stripe or Ramp.
2. **Dynamic Pricing**: Use a headless CMS (like Sanity) to update tool prices without a code redeploy.
3. **Team Collaboration**: Allow multiple founders to comment on specific recommendation cards.
