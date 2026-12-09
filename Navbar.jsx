import { Link, NavLink } from "react-router-dom";

export default function Navbar({ appointmentCount, onRefresh, isSyncing }) {
  const badgeStyle = {
    backgroundColor: appointmentCount > 0 ? "#0f766e" : "#64748b",
    color: "#ffffff",
    padding: "2px 8px",
    borderRadius: "999px",
    fontSize: "0.8rem",
    marginLeft: "6px",
  };

  return (
    <header className="navbar">
      <Link to="/" className="brand">
        CareSlot <span>React</span>
      </Link>

      <nav className="nav-links">
        <NavLink to="/" end className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}>
          Doctors
        </NavLink>
        <NavLink to="/appointments" className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}>
          My Appointments
          <span style={badgeStyle}>{appointmentCount}</span>
        </NavLink>
        <button type="button" className="refresh-btn" onClick={onRefresh} disabled={isSyncing}>
          {isSyncing ? "Syncing..." : "Sync Live Slots"}
        </button>
      </nav>
    </header>
  );
}