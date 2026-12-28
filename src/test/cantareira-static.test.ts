import { describe, expect, it } from "vitest";
import server from "../server";

describe("Cantareira static entry", () => {
  it.each(["/cantareira", "/cantareira/"])("opens the original HTML from %s", async (path) => {
    const response = await server.fetch(new Request(`https://example.com${path}?test=1`), {}, {});
    expect(response.status).toBe(302);
    expect(response.headers.get("location")).toBe("https://example.com/cantareira/index.html?test=1");
  });
});