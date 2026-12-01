import "./../styles/navbar.css";
import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="nav-container">
        {/* 🔥 LOGO SECTION */}
        <div className="nav-logo-container">
          <div className="nav-logo-inner">
            <span className="logo-icon">🛡</span>
            <div className="logo-text">
              <span className="logo-main">ATF</span>
              <span className="logo-sub">ADAPTIVE TRUST FABRIC</span>
            </div>
          </div>
          <div className="logo-scanner-line"></div>
        </div>

        {/* 🔗 NAVIGATION LINKS */}
        <div className="nav-links">
          <Link to="/" className={location.pathname === "/" ? "active" : ""}>
            <span className="nav-text">Dashboard</span>
            <div className="nav-indicator"></div>
          </Link>
          
          <Link to="/network" className={location.pathname === "/network" ? "active" : ""}>
            <span className="nav-text">Network</span>
            <div className="nav-indicator"></div>
          </Link>

          <Link to="/ai" className={location.pathname === "/ai" ? "active" : ""}>
            <span className="nav-text">AI Engine</span>
            <div className="nav-indicator"></div>
          </Link>

          <Link to="/alerts" className={location.pathname === "/alerts" ? "active" : ""}>
            <span className="nav-text">Alerts</span>
            <div className="nav-indicator"></div>
          </Link>

          <Link to="/logs" className={location.pathname === "/logs" ? "active" : ""}>
            <span className="nav-text">Logs</span>
            <div className="nav-indicator"></div>
          </Link>
        </div>

        {/* 🛠 SYSTEM STATUS (Visual Polish) */}
        <div className="nav-system-status">
          <span className="status-label">ENCRYPTION:</span>
          <span className="status-val">ACTIVE</span>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;