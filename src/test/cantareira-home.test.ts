import { afterEach, describe, expect, it, vi } from "vitest";

import { homeResponse, rewriteCantareiraHtml } from "@/routes/home";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("Cantareira /home route", () => {
  it("points the map's relative library paths at the folder that holds them", () => {
    expect(rewriteCantareiraHtml("libs('vendor/three.min.js', 'vendor/OrbitControls.js')")).toContain(
      "libs('/cantareira/vendor/three.min.js', '/cantareira/vendor/OrbitControls.js')",
    );
  });

  it("adds the guard that keeps the Cantareira button from re-selecting a trail", () => {
    const html = rewriteCantareiraHtml(
      '<!DOCTYPE html><body><div id="deck"></div></body>',
    );

    expect(html).toContain('b.id === "home"');
    expect(html).toContain('e.target.id === "deck"');
    expect(html.indexOf("<script>")).toBeGreaterThan(html.indexOf('<div id="deck">'));
    expect(html.endsWith("</body>")).toBe(true);
  });

  it("serves the original map HTML at /home", async () => {
    const fetchMock = vi.fn(async (_input: RequestInfo | URL) =>
      new Response("<!DOCTYPE html><script>libs('vendor/three.min.js')</script>", {
        status: 200,
        headers: { "content-type": "text/html" },
      }),
    );
    vi.stubGlobal("fetch", fetchMock);

    const response = await homeResponse(new Request("https://trilhascantareira.app/home"));
    const calledUrl = fetchMock.mock.calls[0]?.[0];

    expect(String(calledUrl)).toBe("https://trilhascantareira.app/cantareira/index.html");
    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toBe("text/html; charset=utf-8");
    const body = await response.text();
    expect(body).toContain("'/cantareira/vendor/three.min.js'");
    expect(body).toContain('e.target.id === "deck"');
  });

  it("makes Todos use the overview reset instead of retaining the difficulty filter", () => {
    document.body.innerHTML = '<button id="home">Cantareira</button><button data-n=""><span>Todos</span></button>';
    const home = document.getElementById("home")!;
    const overviewClick = vi.spyOn(home, "click");
    const filteredClick = vi.fn();
    const todos = document.querySelector<HTMLButtonElement>('button[data-n=""]')!;
    todos.addEventListener("click", filteredClick);
    const html = rewriteCantareiraHtml("<body></body>");
    const script = html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
    expect(script).toBeDefined();
    new Function(script!)();

    todos.querySelector("span")!.click();

    expect(overviewClick).toHaveBeenCalledTimes(1);
    expect(filteredClick).not.toHaveBeenCalled();
    document.body.innerHTML = "";
  });

  it("falls back to /cantareira/ when the map file cannot be read", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response("nope", { status: 404 })),
    );

    const response = await homeResponse(new Request("https://trilhascantareira.app/home"));

    expect(response.status).toBe(302);
    expect(response.headers.get("location")).toBe("https://trilhascantareira.app/cantareira/");
  });
});
