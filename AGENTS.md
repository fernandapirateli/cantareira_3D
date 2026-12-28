<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

- Preserve the standalone Cantareira site in `public/cantareira/`, except for the user-requested footer credit and the site-icon `<link>` tag; it is static source, not a React route, and its map logic and libraries must remain unchanged.
- Serve the map at `/home` from a server route that reads the static file and rewrites its relative `vendor/` paths to absolute ones; never copy or edit the file to give it a new address.
- Fix the map's trail-list rewind by injecting a small guard script into the HTML served at `/home`, so the "Cantareira" button returns to the overview without re-selecting a trail; never edit the static file for it.
- Resolve the Cantareira directory URL to its explicit static index in the server entry, because the live server does not serve directory indexes.
