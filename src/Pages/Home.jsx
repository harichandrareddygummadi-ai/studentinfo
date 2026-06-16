import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home-hero-container fade-in">
      <div className="hero-content">
        <div className="hero-badge">Academic Portal v1.0.0</div>
        <h1 className="hero-title">
          Manage Student Records <br />
          With <span className="text-gradient">Visual Excellence</span>
        </h1>
        <p className="hero-description">
          A premium, high-speed administration platform to manage student directory details, monitor department stats,
          and track academic scores in real-time.
        </p>

        <div className="hero-cta-buttons">
          <button className="primary-btn hero-btn" onClick={() => navigate('/dashboard')}>
            Explore Dashboard 📊
          </button>
          <button className="secondary-btn hero-btn" onClick={() => navigate('/add')}>
            Register Student 👤
          </button>
        </div>
      </div>

      <div className="hero-visual-container">
        <div className="glow-orb main-orb"></div>
        <div className="glow-orb sub-orb"></div>
        <div className="visual-card-wrapper content-card">
          <div className="visual-card-header">
            <span className="dot-red"></span>
            <span className="dot-yellow"></span>
            <span className="dot-green"></span>
            <span className="window-title">System Status</span>
          </div>
          <div className="visual-card-body">
            <div className="sys-stat-row">
              <span>Department Headroom:</span>
              <span className="status-ok">Optimal</span>
            </div>
            <div className="sys-stat-row">
              <span>Active Branch:</span>
              <span className="branch-highlight">ECE (Electronics)</span>
            </div>
            <div className="sys-stat-row">
              <span>Primary Admin:</span>
              <span className="admin-highlight">Navateja</span>
            </div>
            <div className="sys-stat-row">
              <span>Database Status:</span>
              <span className="status-sync">Synced (LocalStorage)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
