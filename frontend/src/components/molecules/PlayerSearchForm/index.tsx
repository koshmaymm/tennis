import { useState, type FormEvent } from 'react';
import Button from 'atoms/Button';
import Input from 'atoms/Input';
import './index.css';

type TPlayerSearchFormProps = {
  initialSearch: string;
  onSearch: (search: string) => void;
};

const PlayerSearchForm = ({ initialSearch, onSearch }: TPlayerSearchFormProps) => {
  const [text, setText] = useState(initialSearch);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    onSearch(trimmed);
  };

  return (
    <form className="player-search-form" onSubmit={handleSubmit}>
      <Input value={text} onChange={setText} placeholder="Player surname, e.g. Kiianov or Кіянов" size="large" />
      <Button type="submit" variant="primary">
        Search
      </Button>
    </form>
  );
};

export default PlayerSearchForm;
