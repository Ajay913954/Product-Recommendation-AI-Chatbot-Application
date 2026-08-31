import { Plus, MessageSquare, Sun, Moon, X } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';

export default function Sidebar({
  onNewChat,
  theme,
  toggleTheme,
  isMobileOpen,
  closeMobileSidebar
}) {
  return (
    <aside className={`sidebar-container ${isMobileOpen ? 'mobile-open' : ''}`}>
      <div className="sidebar-header">
        {/* "Want new suggestion?" as <a href="/"> — required by Cypress tests */}
        <Link
          to="/"
          className="brand-logo"
          style={{ textDecoration: 'none' }}
          onClick={() => { if (isMobileOpen) closeMobileSidebar(); }}
        >
          <div className="logo-bubble-icon">
            <MessageSquare size={22} fill="#3B82F6" stroke="#3B82F6" />
          </div>
          <span className="brand-header-text">Want new suggestion?</span>
        </Link>

        <button
          type="button"
          className="new-chat-square-btn"
          onClick={() => {
            onNewChat();
            if (isMobileOpen) closeMobileSidebar();
          }}
          title="New Suggestion"
          aria-label="New Chat"
        >
          <Plus size={16} />
        </button>

        <button
          type="button"
          className="mobile-close-btn"
          onClick={closeMobileSidebar}
          aria-label="Close menu"
        >
          <X size={20} />
        </button>
      </div>

      <div className="sidebar-nav">
        {/* Previous Suggestions as <a href="/history"> — required by Cypress tests */}
        <NavLink
          to="/history"
          className={({ isActive }) => `nav-pill-btn ${isActive ? 'active' : ''}`}
          onClick={() => { if (isMobileOpen) closeMobileSidebar(); }}
        >
          Previous Suggestions
        </NavLink>
      </div>

      <div className="sidebar-footer">
        <button
          type="button"
          className="theme-toggle-btn"
          onClick={toggleTheme}
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? (
            <>
              <Sun size={16} className="theme-icon sun" />
              <span>Light Mode</span>
            </>
          ) : (
            <>
              <Moon size={16} className="theme-icon moon" />
              <span>Dark Mode</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
}
