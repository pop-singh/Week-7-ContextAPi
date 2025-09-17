// Landing.jsx
import React from "react";

function Landing() {
  return (
    <div className="landing">
      {/* Hero Section */}
      <header className="hero">
        <h1>Welcome to My App</h1>
        <p>Build faster. Learn better. Ship smarter.</p>
        <button>Get Started</button>
      </header>

      {/* Features Section */}
      <section className="features">
        <h2>Why Choose Us?</h2>
        <div className="feature-list">
          <div className="feature">
            <h3>⚡ Fast</h3>
            <p>Optimized for performance and speed.</p>
          </div>
          <div className="feature">
            <h3>🔒 Secure</h3>
            <p>We keep your data safe with the latest standards.</p>
          </div>
          <div className="feature">
            <h3>💡 Easy</h3>
            <p>Simple design and easy-to-use interface.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2025 My App. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Landing;
