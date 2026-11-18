import './index.css';

type TInputProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
};

const Input = ({ value, onChange, placeholder }: TInputProps) => (
  <input
    className="input"
    value={value}
    placeholder={placeholder}
    onChange={(e) => onChange(e.target.value)}
  />
);

export default Input;
