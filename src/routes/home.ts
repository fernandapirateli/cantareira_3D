import { createFileRoute } from "@tanstack/react-router";

const SOURCE_PATH = "/cantareira/index.html";
const FALLBACK_PATH = "/cantareira/";

// The map's HTML loads its 3D libraries with relative paths ("vendor/..."), which only
// resolve next to /cantareira/. Served from /home they would 404, so point them at the
// folder that actually holds them. The file on disk is never modified.
export function rewriteCantareiraHtml(html: string): string {
  return html.replaceAll("vendor/", "/cantareira/vendor/");
}

export async function homeResponse(request: Request): Promise<Response> {
  try {
    const source = await fetch(new URL(SOURCE_PATH, request.url), {
      headers: { accept: "text/html" },
    });

    if (source.ok) {
      return new Response(rewriteCantareiraHtml(await source.text()), {
        status: 200,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  } catch {
    // The map file could not be read: fall through to the address that serves it directly.
  }

  return Response.redirect(new URL(FALLBACK_PATH, request.url), 302);
}

export const Route = createFileRoute("/home")({
  server: {
    handlers: {
      GET: async ({ request }) => homeResponse(request),
    },
  },
});
