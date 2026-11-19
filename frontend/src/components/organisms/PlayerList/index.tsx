import Button from 'atoms/Button';
import PlayerCard, { type TPlayer } from 'molecules/PlayerCard';
import './index.css';

type TPlayerListProps = {
  players: TPlayer[];
  page: number;
  totalPages: number;
  addedUrls: string[];
  onAdd: (player: TPlayer) => void;
  onPageChange: (page: number) => void;
};

const PlayerList = ({ players, page, totalPages, addedUrls, onAdd, onPageChange }: TPlayerListProps) => (
  <section className="player-list">
    <ul className="player-list__items">
      {players.map((player) => (
        <PlayerCard
          key={player.id}
          player={player}
          added={addedUrls.includes(player.url)}
          onAdd={onAdd}
        />
      ))}
    </ul>
    {totalPages > 1 && (
      <div className="player-list__pagination">
        <Button disabled={page <= 1} onClick={() => onPageChange(page - 1)}>
          ←
        </Button>
        <span className="player-list__page">
          Page {page} of {totalPages}
        </span>
        <Button disabled={page >= totalPages} onClick={() => onPageChange(page + 1)}>
          →
        </Button>
      </div>
    )}
  </section>
);

export default PlayerList;
