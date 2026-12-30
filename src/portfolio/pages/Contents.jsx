export default function Contents({ projects, onSelect }) {
  let lastPage = 0;

  return (
    <nav className="portfolio-contents" aria-label="Portfolio contents">
      <h2>Contents</h2>

      <ol>
        {projects.map(({ section, pages }) => {
          const start = lastPage + 1;
          lastPage += pages.length;

          return (
            <li key={section}>
              <a
                href={`#project-${start}`}
                onClick={(event) => {
                  event.preventDefault();
                  onSelect(start);
                }}
              >
                <span>{section}</span>

                <span>{start === lastPage ? start : `${start}–${lastPage}`}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
