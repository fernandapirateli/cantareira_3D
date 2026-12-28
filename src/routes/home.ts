import { createFileRoute } from "@tanstack/react-router";

const SOURCE_PATH = "/cantareira/index.html";
const FALLBACK_PATH = "/cantareira/";

// The map's HTML loads its 3D libraries with relative paths ("vendor/..."), which only
// resolve next to /cantareira/. Served from /home they would 404, so point them at the
// folder that actually holds them. The file on disk is never modified.
//
// The map also has a bug the owner asked to fix without editing its file: clicking the
// "Cantareira" button rebuilds the trail list and rewinds it to the start. That rewind
// fires a scroll event, and the map's own scroll handler reads it as "the user scrolled"
// and selects the card that ended up in the middle — so the address keeps a trail
// (e.g. /home#trilha-da-bica) instead of going back to the overview. This script swallows
// that single programmatic scroll, and only for a moment after one of those buttons is
// clicked, so normal scrolling of the list still works.
const DECK_REWIND_GUARD = `<script>
(function () {
  var until = 0;
  document.addEventListener("click", function (e) {
    var b = e.target && e.target.closest && e.target.closest("button");
    if (!b) return;
    // "Todos" must reset difficulty too, just like the overview button.
    // Reuse the original overview handler without changing the static map.
    if (b.dataset.n === "") {
      var home = document.getElementById("home");
      if (home) {
        e.preventDefault();
        e.stopImmediatePropagation();
        home.click();
        return;
      }
    }
    if (b.id === "home" || b.dataset.n != null) until = Date.now() + 500;
  }, true);
  document.addEventListener("scroll", function (e) {
    if (Date.now() < until && e.target && e.target.id === "deck") {
      e.stopImmediatePropagation();
    }
  }, true);
})();
</script>`;

export function rewriteCantareiraHtml(html: string): string {
  const withLibs = html.replaceAll("vendor/", "/cantareira/vendor/");

  return withLibs.includes("</body>")
    ? withLibs.replace("</body>", `${DECK_REWIND_GUARD}</body>`)
    : withLibs + DECK_REWIND_GUARD;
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
