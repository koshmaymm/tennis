import type { ReactNode } from 'react';
import { NavLink as RouterNavLink } from 'react-router';
import './index.css';

type TNavLinkProps = { to: string; children: ReactNode };

const NavLink = ({ to, children }: TNavLinkProps) => (
  <RouterNavLink
    to={to}
    end
    className={({ isActive }) => (isActive ? 'nav-link nav-link--active' : 'nav-link')}
  >
    {children}
  </RouterNavLink>
);

export default NavLink;
