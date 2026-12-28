import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { servePortfolioPDF } from "#portfolio-pdf";

function redirectPortfolio({ middlewares }) {
  middlewares.use((request, response, next) => {
    const url = new URL(request.url, "http://localhost");
    if (url.pathname !== "/portfolio") return next();

    response.writeHead(302, { Location: `/portfolio/${url.search}` });
    response.end();
  });
}

export default defineConfig(({ isSsrBuild }) => ({
  appType: "mpa",
  build: {
    rolldownOptions: {
      input: isSsrBuild
        ? ["src/App.jsx", "src/portfolio/Portfolio.jsx"]
        : ["index.html", "portfolio/index.html"],
    },
  },
  resolve: {
    alias: { "@": resolve(import.meta.dirname, "src") },
  },
  plugins: [
    react(),
    tailwindcss(),
    { name: "portfolio-pdf", configureServer: servePortfolioPDF },
    {
      name: "portfolio-trailing-slash",
      configureServer: redirectPortfolio,
      configurePreviewServer: redirectPortfolio,
    },
  ],
}));
