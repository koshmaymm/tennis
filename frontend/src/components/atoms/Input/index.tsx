import './index.css';

type TInputProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  size?: 'default' | 'large';
};

const Input = ({ value, onChange, placeholder, size = 'default' }: TInputProps) => (
  <input
    className={size === 'large' ? 'input input--large' : 'input'}
    value={value}
    placeholder={placeholder}
    onChange={(e) => onChange(e.target.value)}
  />
);

export default Input;
