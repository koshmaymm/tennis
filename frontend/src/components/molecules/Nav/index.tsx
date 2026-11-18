import NavLink from 'atoms/NavLink';
import './index.css';

const Nav = () => (
  <nav className="nav">
    <ul className="nav__list">
      <li className="nav__item">
        <NavLink to="/">Home</NavLink>
      </li>
      <li className="nav__item">
        <NavLink to="/about">About</NavLink>
      </li>
      <li className="nav__item">
        <NavLink to="/players">Players</NavLink>
      </li>
    </ul>
  </nav>
);

export default Nav;
