import { NavLink } from 'react-router-dom';
import { useAuth } from '../../hooks';
import './Navbar.css';

export const Navbar = () => {
  const { logout } = useAuth();

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <NavLink to="/">MyExercises</NavLink>
        </div>
        <div className="navbar-links">
          <NavLink to="/" className={({ isActive }) => isActive ? 'active' : ''}>
            Inicio
          </NavLink>
          <NavLink to="/exercises" className={({ isActive }) => isActive ? 'active' : ''}>
            Ejercicios
          </NavLink>
          <button onClick={logout} className="btn-logout">
            Salir
          </button>
        </div>
      </div>
    </nav>
  );
};
