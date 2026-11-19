import Message from 'atoms/Message';
import type { TPlayer } from 'molecules/PlayerCard';
import PlayerList from 'organisms/PlayerList';
import './index.css';

export type TPlayersResponse = {
  search: string;
  page: number;
  totalPages: number;
  players: TPlayer[];
};

export type TPlayersResult =
  | { status: 'success'; key: string; data: TPlayersResponse }
  | { status: 'error'; key: string; error: string };

type TPlayerSourceProps = {
  title: string;
  href: string;
  accent?: 'blue' | 'amber';
  search: string;
  result: TPlayersResult | null;
  addedUrls: string[];
  onAdd: (player: TPlayer) => void;
  onPageChange: (page: number) => void;
};

const PlayerSource = ({ title, href, accent = 'blue', search, result, addedUrls, onAdd, onPageChange }: TPlayerSourceProps) => {
  const hasPlayers = result?.status === 'success' && result.data.players.length > 0;

  const renderResult = () => {
    if (!result) return <Message>Searching…</Message>;
    if (result.status === 'error') return <Message>Error: {result.error}</Message>;
    if (result.data.players.length === 0) return <Message>No players found for “{search}”.</Message>;
    return (
      <PlayerList
        players={result.data.players}
        page={result.data.page}
        totalPages={result.data.totalPages}
        addedUrls={addedUrls}
        onAdd={onAdd}
        onPageChange={onPageChange}
      />
    );
  };

  return (
    <section className={accent === 'amber' ? 'player-source player-source--amber' : 'player-source'}>
      <header className="player-source__header">
        <h2 className="player-source__title">{title}</h2>
        <a className="player-source__link" href={href} target="_blank" rel="noreferrer">
          Open site ↗
        </a>
      </header>
      <div className={hasPlayers ? 'player-source__body player-source__body--flush' : 'player-source__body'}>
        {renderResult()}
      </div>
    </section>
  );
};

export default PlayerSource;
