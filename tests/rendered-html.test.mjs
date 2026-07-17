import assert from "node:assert/strict";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("renders the Fox family journey", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /The Fox Family Journey/);
  assert.match(html, /From iron and the Mersey to Manila and the Pacific/);
  assert.match(html, /The House on Vito Cruz/);
  assert.match(html, /Lawrence.*Ren.*Fox/);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton/);
});

test("keeps private descendants out of the public page", async () => {
  const response = await render();
  const html = await response.text();
  assert.match(html, /children and all later descendants remain private/i);
  assert.doesNotMatch(html, /Generation V|named descendants/i);
});
