import { Outlet, useParams, useSearchParams, useNavigate } from 'react-router';
import { Navbar } from '../components/Navbar/Navbar';
import { getChars, type CharactersResult } from '../api/fetch';
import { useEffect, useState } from 'react';
import { CharacterCard } from '../components/Character/CharacterCard';
import { Pagination } from '../components/Pagination/Pagination';
import { SearchSection } from '../components/SearchSection/SearchSection';

const initData: CharactersResult = {
  ok: true,
  data: {
    info: { count: 0, pages: 0, next: null, prev: null },
    results: [],
  },
};

export function Main() {
  const [data, setData] = useState<CharactersResult>(initData);
  const [isLoading, setIsLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();

  const { id } = useParams();
  const rawPage = searchParams.get('page');
  const page = rawPage ? Math.max(1, Math.trunc(Number(rawPage)) || 1) : 1;
  const query = (searchParams.get('search') ?? '').trim();

  useEffect(() => {
    const controller = new AbortController();

    getChars(page, controller.signal, query)
      .then((res) => {
        if (controller.signal.aborted) return;
        if (res) setData(res);
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      });

    return () => controller.abort();
  }, [page, query]);

  useEffect(() => {
    if (!searchParams.has('page')) {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          next.set('page', '1');
          return next;
        },
        { replace: true },
      );
    }
  }, [searchParams, setSearchParams]);

  const handleSearch = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    const formData = new FormData(e.currentTarget);
    const value = formData.get('query');

    const query = typeof value === 'string' ? value.trim() : '';
    if (query !== '') {
      setSearchParams({ search: query, page: '1' });
    } else {
      setSearchParams({ page: '1' });
    }
  };

  const navigate = useNavigate();
  const handleClose = () => {
    navigate({ pathname: '/', search: searchParams.toString() });
  };

  const renderCardsContent = () => {
    if (isLoading) {
      return <output className="loading">Loading...</output>;
    }
    if (!data.ok) {
      return <h2>{data.error}</h2>;
    }
    if (data.data.results.length === 0) {
      return <h2>Nothing found</h2>;
    }
    return data.data.results.map((char) => (
      <CharacterCard key={char.id} character={char}>
        {char.id === Number(id) && (
          <>
            <Outlet context={char} />
            <button onClick={handleClose}>Close</button>
          </>
        )}
      </CharacterCard>
    ));
  };

  return (
    <>
      <Navbar />
      <main>
        <h1>Characters</h1>
        <SearchSection query={searchParams.get('search') || ''} searchHandler={handleSearch} />
        <div className="cards">{renderCardsContent()}</div>
      </main>
      {!isLoading && data.ok && data.data.results.length > 0 && (
        <Pagination
          currentPage={page}
          totalPages={data.data.info.pages || 0}
          onPageChange={(nextPage) => {
            setSearchParams((prev) => {
              setIsLoading(true);
              const next = new URLSearchParams(prev);
              next.set('page', String(nextPage));
              return next;
            });
          }}
        />
      )}
    </>
  );
}
