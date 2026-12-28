import { Children, useEffect, useRef, useState } from "react";
import DownloadPDF from "@/portfolio/components/DownloadPDF";

export default function PDFViewer({ children }) {
  const pages = Children.toArray(children);
  const viewport = useRef(null);
  const [current, setCurrent] = useState(0);
  const [fit, setFit] = useState(null);
  const [zoom, setZoom] = useState(null);
  const scale = zoom ?? fit ?? 1;

  useEffect(() => {
    const container = viewport.current;
    const observer = new ResizeObserver(([{ contentRect }]) => {
      const page = container.querySelector('[data-inactive="false"] .portfolio-page');
      const width = contentRect.width / page.offsetWidth;
      const height = contentRect.height / page.offsetHeight;
      setFit(Math.min(width, height));
    });
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (pages.length < 2) return;
    function onKeyDown(event) {
      if (event.altKey || event.metaKey || event.ctrlKey) return;
      if (event.key === "ArrowLeft") setCurrent((i) => Math.max(0, i - 1));
      if (event.key === "ArrowRight") setCurrent((i) => Math.min(pages.length - 1, i + 1));
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [pages.length]);

  useEffect(() => {
    viewport.current.scrollTo(0, 0);
  }, [current]);

  return (
    <main className="pdf-viewer">
      <div className="viewer-toolbar">
        <span className="viewer-title">Lydia Gregory</span>

        <div className="viewer-controls">
          {pages.length > 1 && (
            <div className="flex items-center gap-1">
              <button aria-label="Previous page" disabled={current === 0} onClick={() => setCurrent(current - 1)}>
                ‹
              </button>

              <span aria-live="polite">{current + 1} / {pages.length}</span>

              <button aria-label="Next page" disabled={current === pages.length - 1} onClick={() => setCurrent(current + 1)}>
                ›
              </button>
            </div>
          )}

          <button aria-label="Zoom out" disabled={scale <= 0.25} onClick={() => setZoom(Math.max(0.25, scale - 0.15))}>
            −
          </button>

          <span className="w-12 text-center">{Math.round(scale * 100)}%</span>

          <button aria-label="Zoom in" disabled={scale >= 3} onClick={() => setZoom(Math.min(3, scale + 0.15))}>
            +
          </button>

          <button aria-label="Fit to page" title="Fit to page" onClick={() => setZoom(null)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M3 9V4h5m8 0h5v5M3 15v5h5m8 0h5v-5M7 9h10v6H7z" />
            </svg>
          </button>
        </div>

        <DownloadPDF />
      </div>

      <div className="viewer-viewport" ref={viewport} style={{ "--scale": scale }}>
        {pages.map((page, index) => (
          <div key={page.key} className="page-frame" data-inactive={fit !== null && index !== current}>
            {page}
          </div>
        ))}
      </div>
    </main>
  );
}
