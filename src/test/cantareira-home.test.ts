import { afterEach, describe, expect, it, vi } from "vitest";

import { homeResponse, rewriteCantareiraHtml } from "@/routes/home";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("Cantareira /home route", () => {
  it("points the map's relative library paths at the folder that holds them", () => {
    expect(rewriteCantareiraHtml("libs('vendor/three.min.js', 'vendor/OrbitControls.js')")).toBe(
      "libs('/cantareira/vendor/three.min.js', '/cantareira/vendor/OrbitControls.js')",
    );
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
    expect(await response.text()).toContain("'/cantareira/vendor/three.min.js'");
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
