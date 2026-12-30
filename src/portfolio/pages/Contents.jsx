export default function Contents({ pages, onSelect }) {
  return (
    <nav className="portfolio-contents" aria-label="Portfolio contents">
      <h2>Contents</h2>

      <ol>
        {pages.map(({ section }, index) => {
          if (section === pages[index - 1]?.section) return null;
          const number = index + 1;

          return (
            <li key={section}>
              <a
                href={`#project-${number}`}
                onClick={(event) => {
                  event.preventDefault();
                  onSelect(number);
                }}
              >
                <span>{section}</span>

                <span>{number}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
