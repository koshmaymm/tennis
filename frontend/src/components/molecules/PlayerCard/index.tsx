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

type TPlayerCardProps = { player: TPlayer };

const initials = (name: string) =>
  name
    .split(' ')
    .slice(0, 2)
    .map((part) => part[0])
    .join('');

const PlayerCard = ({ player }: TPlayerCardProps) => {
  const details = [
    player.city,
    player.age !== null && `${player.age} y.o.`,
    player.tournaments !== null && `${player.tournaments} tournaments`,
    player.efficiency !== null && `${player.efficiency}% efficiency`,
  ].filter(Boolean);

  return (
    <li className="player-card">
      {player.photo ? (
        <img className="player-card__photo" src={player.photo} alt="" loading="lazy" />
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
    </li>
  );
};

export default PlayerCard;
