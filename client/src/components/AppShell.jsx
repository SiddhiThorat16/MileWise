import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  CarFront,
  LayoutDashboard,
  ClipboardList,
  Wrench,
  Wallet,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

const navigation = [
  { name: "Overview", to: "/dashboard", icon: LayoutDashboard },
  { name: "My Garage", to: "/garage", icon: CarFront },
  { name: "Service History", to: "/service-history", icon: ClipboardList },
  { name: "Maintenance", to: "/maintenance", icon: Wrench },
  { name: "Expenses", to: "/expenses", icon: Wallet },
];

function AppShell({ children, title, eyebrow, actions }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="app-shell">
      <aside className={`app-sidebar ${menuOpen ? "is-open" : ""}`}>
        <div className="sidebar-brand">
          <div className="brand-mark">
            <CarFront size={22} />
          </div>
          <span>MileWise</span>
          <button
            type="button"
            className="sidebar-close"
            onClick={() => setMenuOpen(false)}
            aria-label="Close navigation"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="sidebar-nav" aria-label="Primary navigation">
          {navigation.map((item) => {
            const Icon = item.icon;
            const active =
              location.pathname === item.to ||
              (item.to === "/service-history" &&
                location.pathname === "/service-history");

            return (
              <Link
                key={item.to}
                to={item.to}
                className={`sidebar-link ${active ? "active" : ""}`}
                onClick={() => setMenuOpen(false)}
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <button type="button" className="sidebar-logout" onClick={handleLogout}>
          <LogOut size={19} />
          <span>Log out</span>
        </button>
      </aside>

      {menuOpen && (
        <button
          type="button"
          className="sidebar-backdrop"
          aria-label="Close navigation"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <div className="app-workspace">
        <header className="app-topbar">
          <button
            type="button"
            className="mobile-menu-button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation"
          >
            <Menu size={22} />
          </button>

          <div className="topbar-heading">
            {eyebrow && <p>{eyebrow}</p>}
            {title && <h1>{title}</h1>}
          </div>

          {actions && <div className="topbar-actions">{actions}</div>}
        </header>

        <main className="app-content">{children}</main>
      </div>
    </div>
  );
}

export default AppShell;
