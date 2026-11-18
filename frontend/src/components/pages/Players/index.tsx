import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router';
import { apiGet } from '../../../api';
import Title from 'atoms/Title';
import Message from 'atoms/Message';
import PlayerSearchForm from 'molecules/PlayerSearchForm';
import PlayerSource, { type TPlayersResponse, type TPlayersResult } from 'organisms/PlayerSource';
import './index.css';

const usePlayerSearch = (path: string, search: string, page: number) => {
  const key = `${search}|${page}`;
  const [result, setResult] = useState<TPlayersResult | null>(null);

  useEffect(() => {
    if (!search) return;
    let ignore = false;
    const query = new URLSearchParams({ search, page: String(page) });

    apiGet<TPlayersResponse>(`${path}?${query}`)
      .then((data) => !ignore && setResult({ status: 'success', key, data }))
      .catch((e: Error) => !ignore && setResult({ status: 'error', key, error: e.message }));

    return () => {
      ignore = true;
    };
  }, [path, search, page, key]);

  return result?.key === key ? result : null;
};

const Players = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get('search') ?? '';
  const ttwPage = Number(searchParams.get('page')) || 1;
  const ligasPage = Number(searchParams.get('ligasPage')) || 1;
  const ttwResult = usePlayerSearch('/players', search, ttwPage);
  const ligasResult = usePlayerSearch('/players/ligas', search, ligasPage);

  const changePage = (param: string) => (next: number) =>
    setSearchParams((prev) => {
      const params = new URLSearchParams(prev);
      params.set(param, String(next));
      return params;
    });

  return (
    <div className="players">
      <Title>Players</Title>
      <PlayerSearchForm initialSearch={search} onSearch={(next) => setSearchParams({ search: next })} />
      {search ? (
        <div className="players__sources">
          <PlayerSource
            title="ttwrating.com"
            search={search}
            result={ttwResult}
            onPageChange={changePage('page')}
          />
          <PlayerSource
            title="ligas.io · UTTF ranking"
            search={search}
            result={ligasResult}
            onPageChange={changePage('ligasPage')}
          />
        </div>
      ) : (
        <Message>Search for a player on ttwrating.com and the UTTF ranking on ligas.io by surname.</Message>
      )}
    </div>
  );
};

export default Players;
