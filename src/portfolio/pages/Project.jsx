import Caption from "@/portfolio/components/Caption";

export default function Project({ page, number }) {
  const Layout = page.layout;

  return (
    <section className="portfolio-project">
      <span className="project-number">{number}</span>

      <h2 className={Layout ? "sr-only" : undefined}>{page.section}</h2>

      {Layout ? (
        <Layout />
      ) : (
        <div className="mt-auto grid auto-cols-fr grid-flow-col gap-8">
          {(page.titles ?? [page.title]).map((title) => (
            <Caption key={title} title={title} medium={page.medium} year={page.year}>
              {page.caption}
            </Caption>
          ))}
        </div>
      )}
    </section>
  );
}
