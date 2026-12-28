import { chromium } from "playwright";

export const pdfPath = "/portfolio/lydia-gregory-portfolio.pdf";

export async function renderPortfolioPDF(origin) {
  const browser = await chromium.launch();
  try {
    const tab = await browser.newPage();
    await tab.emulateMedia({ media: "print" });
    await tab.goto(new URL("/portfolio/", origin).href);
    const pages = tab.locator(".portfolio-page");
    await pages.first().waitFor();

    await tab.evaluate(async () => {
      await Promise.all(Array.from(document.images, (image) => image.decode()));
      await document.fonts.ready;
      if ([...document.fonts].some((font) => font.status === "error")) {
        throw new Error("A portfolio font failed to load");
      }
    });

    const overflow = await pages.evaluateAll((sheets) =>
      sheets.findIndex((sheet) => sheet.scrollHeight > sheet.clientHeight || sheet.scrollWidth > sheet.clientWidth)
    );
    if (overflow !== -1) throw new Error(`Portfolio page ${overflow + 1} overflows its bounds`);

    const pdf = await tab.pdf({ preferCSSPageSize: true, printBackground: true, tagged: true });
    if (pdf.length > 30_000_000) throw new Error("Portfolio PDF exceeds 30 MB");
    return pdf;
  } finally {
    await browser.close();
  }
}

// In development, render the current work on demand. Production serves a static file.
export function servePortfolioPDF(server) {
  server.middlewares.use(pdfPath, async (_request, response, next) => {
    try {
      const pdf = await renderPortfolioPDF(server.resolvedUrls.local[0]);
      response.writeHead(200, { "Content-Type": "application/pdf", "Cache-Control": "no-store" });
      response.end(pdf);
    } catch (error) {
      next(error);
    }
  });
}
