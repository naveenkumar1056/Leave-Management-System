import { Link, useNavigate, useLocation } from 'react-router-dom';

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem('user'));

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/');
  };

  if (!user) return null;

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <span className="navbar-brand">
        <span className="brand-icon">📋</span>
        <span>LeaveHub</span>
      </span>
      <div className="navbar-links">
        {user.role === 'EMPLOYEE' && (
          <>
            <Link
              to="/employee"
              className={isActive('/employee') ? 'nav-link-active' : ''}
            >
              <span>Dashboard</span>
            </Link>
            <Link
              to="/apply"
              className={isActive('/apply') ? 'nav-link-active' : ''}
            >
              <span>Apply Leave</span>
            </Link>
            <Link
              to="/history"
              className={isActive('/history') ? 'nav-link-active' : ''}
            >
              <span>History</span>
            </Link>
          </>
        )}
        {user.role === 'ADMIN' && (
          <Link
            to="/admin"
            className={isActive('/admin') ? 'nav-link-active' : ''}
          >
            <span>Dashboard</span>
          </Link>
        )}
        <button className="btn-logout" onClick={handleLogout}>
          ↗ Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
