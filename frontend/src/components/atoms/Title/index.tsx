import type { ReactNode } from 'react';
import './index.css';

type TTitleProps = { children: ReactNode };

const Title = ({ children }: TTitleProps) => <h1 className="title">{children}</h1>;

export default Title;
