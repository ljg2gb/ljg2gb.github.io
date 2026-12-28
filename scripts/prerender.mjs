import { readFile, writeFile } from "node:fs/promises";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import App from "../.ssr/App.js";

const html = await readFile("dist/index.html", "utf8");
const root = '<div id="root"></div>';
if (!html.includes(root)) throw new Error("Could not find the React mount point");

const markup = renderToString(createElement(App));
await writeFile("dist/index.html", html.replace(root, () => `<div id="root">${markup}</div>`));
