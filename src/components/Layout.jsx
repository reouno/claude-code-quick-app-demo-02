import { NavLink, Outlet } from 'react-router-dom'

export default function Layout() {
  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-mark" />
          <div>
            <div className="brand-name">HERMES</div>
            <div className="brand-tag">sales · auto</div>
          </div>
        </div>

        <nav className="nav">
          <div className="nav-section">Workspace</div>
          <NavLink to="/" end className="nav-link">
            <span className="dot" /> Dashboard
          </NavLink>
          <NavLink to="/leads" className="nav-link">
            <span className="dot" /> Leads
          </NavLink>

          <div className="nav-section">Agent</div>
          <a className="nav-link" href="#">
            <span className="dot" /> Sequences
          </a>
          <a className="nav-link" href="#">
            <span className="dot" /> Templates
          </a>
          <a className="nav-link" href="#">
            <span className="dot" /> Inbox
          </a>

          <div className="nav-section">Account</div>
          <a className="nav-link" href="#">
            <span className="dot" /> Settings
          </a>
        </nav>

        <div className="sidebar-footer">
          v0.1.0-proto<br />
          agent: gpt-auto-sdr<br />
          © 2026 hermes.ai
        </div>
      </aside>

      <main className="main">
        <Outlet />
      </main>
    </div>
  )
}
