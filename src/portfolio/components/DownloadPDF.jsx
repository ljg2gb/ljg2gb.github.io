export default function DownloadPDF() {
  return (
    <a className="download-pdf" href="/portfolio/lydia-gregory-portfolio.pdf" download>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
        <path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4" />
      </svg>

      Download PDF
    </a>
  );
}
