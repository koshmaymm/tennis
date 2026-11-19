import { useState } from 'react';
import Button from 'atoms/Button';
import './index.css';

export type TPlayer = {
  id: string;
  name: string;
  url: string;
  photo: string | null;
  rating: number | null;
  city: string | null;
  age: number | null;
  gender: string | null;
  tournaments: number | null;
  efficiency: number | null;
};

type TPlayerCardProps = {
  player: TPlayer;
  added?: boolean;
  onAdd?: (player: TPlayer) => void;
  onRemove?: (player: TPlayer) => void;
};

const initials = (name: string) =>
  name
    .split(' ')
    .slice(0, 2)
    .map((part) => part[0])
    .join('');

const PlayerCard = ({ player, added = false, onAdd, onRemove }: TPlayerCardProps) => {
  const [photoFailed, setPhotoFailed] = useState(false);
  const details = [
    player.city,
    player.age !== null && `${player.age} y.o.`,
    player.tournaments !== null && `${player.tournaments} tournaments`,
    player.efficiency !== null && `${player.efficiency}% efficiency`,
  ].filter(Boolean);

  return (
    <li className={added ? 'player-card player-card--disabled' : 'player-card'}>
      {player.photo && !photoFailed ? (
        <img
          className="player-card__photo"
          src={player.photo}
          alt=""
          loading="lazy"
          onError={() => setPhotoFailed(true)}
        />
      ) : (
        <span className="player-card__photo player-card__photo--empty">{initials(player.name)}</span>
      )}
      <div className="player-card__info">
        <a className="player-card__name" href={player.url} target="_blank" rel="noreferrer">
          {player.name}
        </a>
        <span className="player-card__details">{details.join(' · ')}</span>
      </div>
      <span className="player-card__rating">{player.rating ?? '—'}</span>
      {onAdd && (
        <Button
          title={added ? 'Already in the tournament' : 'Add to the tournament'}
          disabled={added}
          onClick={() => onAdd(player)}
        >
          {added ? 'Added' : 'Add'}
        </Button>
      )}
      {onRemove && (
        <Button title="Remove from the tournament" onClick={() => onRemove(player)}>
          Remove
        </Button>
      )}
    </li>
  );
};

export default PlayerCard;
