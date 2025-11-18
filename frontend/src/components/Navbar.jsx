import './Navbar.css';

const Navbar = ({ user, onLogout, loading }) => {
  return (
    <header className="navbar">
      <div>
        <p className="navbar-title">Little Todo</p>
        <p className="navbar-subtitle">Stay on top of your day</p>
      </div>

      <div className="navbar-actions">
        {loading ? (
          <span className="navbar-status">Checking session...</span>
        ) : user ? (
          <>
            <span className="navbar-user">Hi, {user.username}</span>
            <button className="ghost" onClick={onLogout}>
              Logout
            </button>
          </>
        ) : (
          <span className="navbar-status">Sign in to manage todos</span>
        )}
      </div>
    </header>
  );
};

export default Navbar;
