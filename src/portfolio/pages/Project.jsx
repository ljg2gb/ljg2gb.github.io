import Caption from "@/portfolio/components/Caption";

export default function Project({ page, number }) {
  const Layout = page.layout;

  return (
    <section className="portfolio-project">
      <span className="project-number">{number}</span>

      <h2 className={Layout && !page.showHeading ? "sr-only" : undefined}>{page.section}</h2>

      {Layout ? (
        <Layout />
      ) : (
        <Caption title={page.title} medium={page.medium} location={page.location} year={page.year}>
          {page.caption}
        </Caption>
      )}
    </section>
  );
}
