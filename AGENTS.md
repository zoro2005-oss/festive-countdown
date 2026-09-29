<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep Minuit Pile as a frontend-only single scrolling route; Amazon handles all commerce, because the site intentionally stores no customer or payment data.
- Centralize all outbound purchase behavior in `src/lib/amazon.js`, because every purchase control must use the same Amazon.fr destination and optional affiliate tag.
- Keep the background visual in one imperative Three.js scene with explicit disposal, because animation lifecycle and mobile particle budgets must remain controlled.
