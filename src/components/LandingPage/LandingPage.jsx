import './LandingPage.css';

  function LandingPage() {
    return (
      <main className="landing-page">
        {/* Hero Section */}
        <section className="hero">
          <div className="hero-container">
            <div className="hero-content">
              <h1>Welcome to Our Amazing Website</h1>
              <p>We create beautiful and functional web experiences that help your
  business grow.</p>
              <div className="hero-buttons">
                <button className="btn btn-primary">Get Started</button>
                <button className="btn btn-secondary">Learn More</button>
              </div>
            </div>
            <div className="hero-image">
              <div className="placeholder-image">🚀</div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="features">
          <div className="container">
            <h2>Why Choose Us?</h2>
            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-icon">⚡</div>
                <h3>Fast Performance</h3>
                <p>Lightning-fast loading times for better user experience.</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">🎨</div>
                <h3>Beautiful Design</h3>
                <p>Modern and clean designs that look great on all devices.</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">🔒</div>
                <h3>Secure & Reliable</h3>
                <p>Built with security best practices and reliable
  infrastructure.</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="cta">
          <div className="container">
            <h2>Ready to Get Started?</h2>
            <p>Join thousands of satisfied customers today!</p>
            <button className="btn btn-primary btn-large">Start Your
  Journey</button>
          </div>
        </section>
      </main>
    );
  }

  export default LandingPage;