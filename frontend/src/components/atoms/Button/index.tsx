import type { ReactNode } from 'react';
import './index.css';

type TButtonProps = {
  type?: 'button' | 'submit';
  variant?: 'default' | 'primary';
  disabled?: boolean;
  title?: string;
  onClick?: () => void;
  children: ReactNode;
};

const Button = ({ type = 'button', variant = 'default', disabled, title, onClick, children }: TButtonProps) => (
  <button
    type={type}
    className={variant === 'primary' ? 'button button--primary' : 'button'}
    disabled={disabled}
    title={title}
    onClick={onClick}
  >
    {children}
  </button>
);

export default Button;
