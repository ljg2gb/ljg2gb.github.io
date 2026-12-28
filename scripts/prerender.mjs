import { readFile, writeFile } from "node:fs/promises";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import App from "#ssr/App.js";
import Portfolio from "#ssr/Portfolio.js";
import { preview } from "vite";
import { renderPortfolioPDF, pdfPath } from "#portfolio-pdf";

async function prerender(path, Page) {
  const html = await readFile(path, "utf8");
  const root = '<div id="root"></div>';
  if (!html.includes(root)) throw new Error(`Missing React mount point in ${path}`);

  const markup = renderToString(createElement(Page));
  await writeFile(path, html.replace(root, () => `<div id="root">${markup}</div>`));
}

await prerender("dist/index.html", App);
await prerender("dist/portfolio/index.html", Portfolio);

const server = await preview({ preview: { host: "127.0.0.1", port: 0 } });
try {
  const pdf = await renderPortfolioPDF(server.resolvedUrls.local[0]);
  await writeFile(`dist${pdfPath}`, pdf);
} finally {
  await server.close();
}
