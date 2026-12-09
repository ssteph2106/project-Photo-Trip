import { NavLink } from 'react-router-dom';
import '../../styles/Header.css';

function Header() {
  return (
    <header className="header">
      <NavLink to="/" className="header__logo" aria-label="PhotoTrip, ir al inicio">
        PhotoTrip
      </NavLink>

      <nav className="header__navigation" aria-label="Navegación principal">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? 'header__link active' : 'header__link'
          }
        >
          Inicio
        </NavLink>

        <NavLink
          to="/about"
          className={({ isActive }) =>
            isActive ? 'header__link active' : 'header__link'
          }
        >
          Sobre la autora
        </NavLink>
      </nav>
    </header>
  )
}

export default Header
