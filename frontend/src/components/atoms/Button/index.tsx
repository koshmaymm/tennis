import type { ReactNode } from 'react';
import './index.css';

type TButtonProps = {
  type?: 'button' | 'submit';
  disabled?: boolean;
  onClick?: () => void;
  children: ReactNode;
};

const Button = ({ type = 'button', disabled, onClick, children }: TButtonProps) => (
  <button type={type} className="button" disabled={disabled} onClick={onClick}>
    {children}
  </button>
);

export default Button;
