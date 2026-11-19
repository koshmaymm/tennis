import Message from 'atoms/Message';
import PlayerCard, { type TPlayer } from 'molecules/PlayerCard';
import './index.css';

export type TTournamentResponse = { players: TPlayer[] };

type TTournamentListProps = {
  players: TPlayer[];
  error: string | null;
  onRemove: (player: TPlayer) => void;
};

const TournamentList = ({ players, error, onRemove }: TTournamentListProps) => {
  const renderBody = () => {
    if (error) return <Message>Error: {error}</Message>;
    if (players.length === 0) return <Message>No players yet. Press “Add” next to a player to include them.</Message>;
    return (
      <ul className="tournament-list__items">
        {players.map((player) => (
          <PlayerCard key={player.url} player={player} onRemove={onRemove} />
        ))}
      </ul>
    );
  };

  return (
    <section className="tournament-list">
      <header className="tournament-list__header">
        <h2 className="tournament-list__title">New tournament</h2>
        <span className="tournament-list__count">
          {players.length} {players.length === 1 ? 'player' : 'players'}
        </span>
      </header>
      <div
        className={
          !error && players.length > 0
            ? 'tournament-list__body tournament-list__body--flush'
            : 'tournament-list__body'
        }
      >
        {renderBody()}
      </div>
    </section>
  );
};

export default TournamentList;
