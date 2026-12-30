export default function Page({ children, id }) {
  return <article id={id} className="portfolio-page">{children}</article>;
}
