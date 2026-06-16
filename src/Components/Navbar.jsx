import { NavLink } from 'react-router-dom';

const Navbar = () => {
  return (
    <header className="navbar-container">
      <NavLink to="/" className="navbar-brand" style={{ textDecoration: 'none' }}>
        <div className="brand-logo">🎓</div>
        <h2>Student<span className="accent-text">Info</span></h2>
      </NavLink>
      
      <nav>
        <ul className="nav-links">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) => `nav-btn ${isActive ? 'active' : ''}`}
              end
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/dashboard"
              className={({ isActive }) => `nav-btn ${isActive ? 'active' : ''}`}
            >
              Dashboard
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/add"
              className={({ isActive }) => `nav-btn ${isActive ? 'active' : ''}`}
            >
              Add Student
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/statistics"
              className={({ isActive }) => `nav-btn ${isActive ? 'active' : ''}`}
            >
              Statistics
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/about"
              className={({ isActive }) => `nav-btn ${isActive ? 'active' : ''}`}
            >
              About
            </NavLink>
          </li>
        </ul>
      </nav>

      <div className="navbar-badge">
        <span className="pulse-dot"></span>
        System Active
      </div>
    </header>
  );
};

export default Navbar;