import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const output = fileURLToPath(new URL("../github-pages/", import.meta.url));
const client = fileURLToPath(new URL("../dist/client/", import.meta.url));
const repository = process.env.GITHUB_REPOSITORY?.split("/")[1] ?? "fox-family-journey";
const basePath = process.env.GITHUB_ACTIONS ? `/${repository}` : "";
const origin = process.env.NEXT_PUBLIC_SITE_URL ?? "https://analyticsinaction.github.io/fox-family-journey";

const workerUrl = new URL("../dist/server/index.js", import.meta.url);
workerUrl.searchParams.set("export", Date.now().toString());
const { default: worker } = await import(workerUrl.href);
const response = await worker.fetch(
  new Request("http://localhost/", { headers: { accept: "text/html" } }),
  { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
  { waitUntil() {}, passThroughOnException() {} },
);

if (!response.ok) throw new Error(`Render failed with ${response.status}`);

let html = await response.text();
if (basePath) {
  html = html
    .replaceAll("/assets/", `${basePath}/assets/`)
    .replaceAll('href="/favicon.svg"', `href="${basePath}/favicon.svg"`)
    .replaceAll('src="/og.png"', `src="${basePath}/og.png"`);
}

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
await cp(client, output, { recursive: true });
await writeFile(new URL("../github-pages/index.html", import.meta.url), html);
await writeFile(new URL("../github-pages/404.html", import.meta.url), html);
await writeFile(new URL("../github-pages/.nojekyll", import.meta.url), "");

const written = await readFile(new URL("../github-pages/index.html", import.meta.url), "utf8");
if (!written.includes("The Fox Family Journey")) throw new Error("Exported page is missing its title");
if (!written.includes("children and all later descendants remain private")) {
  throw new Error("The public privacy boundary is missing from the export");
}

console.log(`GitHub Pages export written to ${output.replace(root, "")}`);
