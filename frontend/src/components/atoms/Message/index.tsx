import type { ReactNode } from 'react';
import './index.css';

type TMessageProps = { children: ReactNode };

const Message = ({ children }: TMessageProps) => <p className="message">{children}</p>;

export default Message;
