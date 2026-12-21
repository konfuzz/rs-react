interface SearchSectionProps {
  searchHandler: (e: React.SubmitEvent<HTMLFormElement>) => void;
  query: string;
}

export function SearchSection({ searchHandler, query }: SearchSectionProps) {
  return (
    <section className="search">
      <form className="search__inner" onSubmit={searchHandler}>
        <input name="query" type="text" placeholder="Search characters..." defaultValue={query} />
        <button type="submit">Search</button>
      </form>
    </section>
  );
}
