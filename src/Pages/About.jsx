
const About = () => {
  return (
    <div className="about-page fade-in">
      <div className="page-header-container">
        <div>
          <h1 className="page-title">About Platform</h1>
          <p className="page-subtitle">Premium student information dashboard designed for high-performance administration.</p>
        </div>
      </div>

      <div className="about-content-grid">
        <div className="content-card about-card">
          <h3>🎓 Student Information System</h3>
          <p>
            This Student Information System provides a seamless administrative console to register,
            track, modify, and delete student academic details in real-time. By utilizing modern web state architecture,
            updates persist instantaneously with local storage integration.
          </p>
          <p>
            Designed with core user-experience tenets: visual hierarchy, dynamic responsive grids, and harmonized dark-mode color aesthetics.
          </p>
        </div>

        <div className="content-card about-card">
          <h3>⚡ Technology Stack</h3>
          <ul className="tech-stack-list">
            <li>
              <strong>Framework:</strong> React (v19) powered by Vite HMR (Hot Module Replacement)
            </li>
            <li>
              <strong>State Engine:</strong> React Context API with state Hooks for lightweight data synchronization
            </li>
            <li>
              <strong>Styling System:</strong> Vanilla CSS Custom Properties (Variables) with HSL color tailoring and glassmorphic designs
            </li>
            <li>
              <strong>Data Layer:</strong> Syncs to LocalStorage for persistent sessions
            </li>
          </ul>
        </div>

        <div className="content-card about-card full-width">
          <h3>✨ Key Highlights</h3>
          <div className="highlights-grid">
            <div className="highlight-item">
              <span className="highlight-icon">🔒</span>
              <h4>Validation Controls</h4>
              <p>Form validator protects inputs (emails, phone format, GPA limits between 0.00 and 10.00) from corrupting the dataset.</p>
            </div>
            <div className="highlight-item">
              <span className="highlight-icon">📊</span>
              <h4>Reactive Analytics</h4>
              <p>Built-in statistics module calculates average GPA, honors levels, and department-wise strengths on-the-fly.</p>
            </div>
            <div className="highlight-item">
              <span className="highlight-icon">⚡</span>
              <h4>Instant Search</h4>
              <p>State filtering matches query results in real-time across name, roll number, or email records without roundtrips.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
