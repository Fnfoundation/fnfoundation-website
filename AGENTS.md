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

## Architecture
- Use TanStack Start file-based routes: the homepage owns its section anchors, and event stories use dedicated public routes so each can have unique metadata and a shareable URL.
- Site images are real files in src/assets imported through Vite, not Lovable `.asset.json` pointers: the site is also deployed from GitHub to Vercel, where `/__l5e/` asset URLs do not exist.
