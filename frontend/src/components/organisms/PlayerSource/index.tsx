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
  search: string;
  result: TPlayersResult | null;
  onPageChange: (page: number) => void;
};

const PlayerSource = ({ title, search, result, onPageChange }: TPlayerSourceProps) => {
  const renderResult = () => {
    if (!result) return <Message>Searching…</Message>;
    if (result.status === 'error') return <Message>Error: {result.error}</Message>;
    if (result.data.players.length === 0) return <Message>No players found for “{search}”.</Message>;
    return (
      <PlayerList
        players={result.data.players}
        page={result.data.page}
        totalPages={result.data.totalPages}
        onPageChange={onPageChange}
      />
    );
  };

  return (
    <section className="player-source">
      <h2 className="player-source__title">{title}</h2>
      {renderResult()}
    </section>
  );
};

export default PlayerSource;
