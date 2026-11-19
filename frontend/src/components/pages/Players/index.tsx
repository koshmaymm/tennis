import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router';
import { apiDelete, apiGet, apiPost } from '../../../api';
import Title from 'atoms/Title';
import Message from 'atoms/Message';
import type { TPlayer } from 'molecules/PlayerCard';
import PlayerSearchForm from 'molecules/PlayerSearchForm';
import PlayerSource, { type TPlayersResponse, type TPlayersResult } from 'organisms/PlayerSource';
import TournamentList, { type TTournamentResponse } from 'organisms/TournamentList';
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

const useTournament = () => {
  const [players, setPlayers] = useState<TPlayer[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;

    apiGet<TTournamentResponse>('/tournament/players')
      .then((data) => !ignore && setPlayers(data.players))
      .catch((e: Error) => !ignore && setError(e.message));

    return () => {
      ignore = true;
    };
  }, []);

  const addPlayer = (player: TPlayer) =>
    apiPost<TTournamentResponse>('/tournament/players', player)
      .then((data) => {
        setPlayers(data.players);
        setError(null);
      })
      .catch((e: Error) => setError(e.message));

  const removePlayer = (player: TPlayer) =>
    apiDelete<TTournamentResponse>(`/tournament/players?${new URLSearchParams({ url: player.url })}`)
      .then((data) => {
        setPlayers(data.players);
        setError(null);
      })
      .catch((e: Error) => setError(e.message));

  return { players, error, addPlayer, removePlayer };
};

const Players = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get('search') ?? '';
  const ttwPage = Number(searchParams.get('page')) || 1;
  const ligasPage = Number(searchParams.get('ligasPage')) || 1;
  const ttwResult = usePlayerSearch('/players', search, ttwPage);
  const ligasResult = usePlayerSearch('/players/ligas', search, ligasPage);
  const tournament = useTournament();
  const addedUrls = tournament.players.map((player) => player.url);

  const changePage = (param: string) => (next: number) =>
    setSearchParams((prev) => {
      const params = new URLSearchParams(prev);
      params.set(param, String(next));
      return params;
    });

  return (
    <div className="players">
      <header className="players__header">
        <Title>Players</Title>
        <p className="players__subtitle">Search ttwrating.com and the UTTF ranking on ligas.io at once.</p>
      </header>
      <PlayerSearchForm initialSearch={search} onSearch={(next) => setSearchParams({ search: next })} />
      {search ? (
        <div className="players__sources">
          <PlayerSource
            title="ttwrating.com"
            href="https://ttwrating.com"
            search={search}
            result={ttwResult}
            addedUrls={addedUrls}
            onAdd={tournament.addPlayer}
            onPageChange={changePage('page')}
          />
          <PlayerSource
            title="ligas.io · UTTF ranking"
            href="https://ligas.io/uttf/ranking/men"
            accent="amber"
            search={search}
            result={ligasResult}
            addedUrls={addedUrls}
            onAdd={tournament.addPlayer}
            onPageChange={changePage('ligasPage')}
          />
        </div>
      ) : (
        <Message>Type a surname in English, Ukrainian or Russian to see results from both rankings.</Message>
      )}
      <TournamentList
        players={tournament.players}
        error={tournament.error}
        onRemove={tournament.removePlayer}
      />
    </div>
  );
};

export default Players;
