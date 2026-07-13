import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-page">
      {/* Floating decorative orbs */}
      <div className="home-orb home-orb--1" />
      <div className="home-orb home-orb--2" />
      <div className="home-orb home-orb--3" />

      {/* Navigation bar */}
      <header className="home-nav">
        <div className="home-nav-inner">
          <span className="navbar-brand">
            <span className="brand-icon">📋</span>
            <span>LeaveHub</span>
          </span>
          <div className="home-nav-actions">
            <button className="btn btn-ghost" onClick={() => navigate('/login')}>
              Sign In
            </button>
            <button className="btn btn-primary" onClick={() => navigate('/signup')}>
              Get Started
            </button>
          </div>
        </div>
      </header>

      {/* Hero section */}
      <section className="home-hero">
        <div className="home-hero-badge">✨ Built for modern teams</div>
        <h1 className="home-hero-title">
          Leave Management
          <span className="home-hero-gradient"> Made Simple</span>
        </h1>
        <p className="home-hero-subtitle">
          A streamlined platform to apply for leave, track approvals, and manage
          your team's time off — all in one beautiful dashboard.
        </p>
        <div className="home-hero-actions">
          <button
            className="btn btn-primary btn-lg"
            onClick={() => navigate('/signup')}
          >
            🚀 Create Free Account
          </button>
          <button
            className="btn btn-secondary btn-lg"
            onClick={() => navigate('/login')}
          >
            Sign In →
          </button>
        </div>
      </section>

      {/* Features section */}
      <section className="home-features">
        <div className="home-features-grid">
          <div className="home-feature-card">
            <div className="home-feature-icon home-feature-icon--purple">⚡</div>
            <h3>Quick Applications</h3>
            <p>Submit leave requests in seconds with an intuitive form. No paperwork, no hassle.</p>
          </div>
          <div className="home-feature-card">
            <div className="home-feature-icon home-feature-icon--blue">📊</div>
            <h3>Real-time Tracking</h3>
            <p>Track your leave status instantly. Get updates the moment your request is approved or rejected.</p>
          </div>
          <div className="home-feature-card">
            <div className="home-feature-icon home-feature-icon--green">🛡️</div>
            <h3>Admin Dashboard</h3>
            <p>Administrators can review, approve, or reject requests with a single click from a centralized panel.</p>
          </div>
          <div className="home-feature-card">
            <div className="home-feature-icon home-feature-icon--amber">📅</div>
            <h3>Leave History</h3>
            <p>Access a complete record of all past applications with status summaries and statistics.</p>
          </div>
        </div>
      </section>

      {/* CTA section */}
      <section className="home-cta">
        <div className="home-cta-card">
          <h2>Ready to get started?</h2>
          <p>Join now and simplify your leave management workflow.</p>
          <div className="home-cta-actions">
            <button
              className="btn btn-primary btn-lg"
              onClick={() => navigate('/signup')}
            >
              Create Account — It's Free
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="home-footer">
        <p>© 2026 LeaveHub. Built with ❤️ for college leave management.</p>
      </footer>
    </div>
  );
}

export default Home;
