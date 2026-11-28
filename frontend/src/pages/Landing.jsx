import { useNavigate } from "react-router-dom";
import "./Landing.css";

function Landing() {
  const navigate = useNavigate();

  return (
    <div className="landing">
      <nav className="nav">
        <span className="nav-logo">AgriSolace</span>
        <div className="nav-links">
          <button
            className="nav-btn-outline"
            onClick={() => navigate("/login")}
          >
            Sign in
          </button>
          <button
            className="nav-btn-primary"
            onClick={() => navigate("/login?tab=register")}
          >
            Get started
          </button>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <p className="hero-eyebrow">
            Built for South African commercial farmers
          </p>
          <h1>Smart farming decisions, every day</h1>
        </div>
        <div className="hero-scroll">
          <span>Scroll to explore</span>
          <div className="scroll-line"></div>
        </div>
      </section>

      <section className="features-section">
        <div className="section-inner">
          <p className="section-eyebrow">What you get</p>
          <h2>Everything you need to make better decisions</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon"></div>
              <h3>15 day forecasts</h3>
              <p>
                Detailed day-by-day weather recommendations for your exact
                region across all nine South African provinces.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon"></div>
              <h3>Plain language recommendations</h3>
              <p>
                No raw data or complex charts. Just clear, actionable
                recommendations like "Delay irrigation, heavy rain expected in 3
                days."
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon"></div>
              <h3>Real-time alerts</h3>
              <p>
                Urgent weather events trigger immediate alerts so you can act
                before conditions change on your farm.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon"></div>
              <h3>Region specific</h3>
              <p>
                Data is pulled for your specific province and town, not a
                general South African forecast but your farm's forecast.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="stats">
        <div className="section-inner">
          <p className="section-eyebrow light">
            South African commercial farming
          </p>
          <h2 className="light">The sector that feeds the nation</h2>
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-num">32 000</div>
              <div className="stat-label">
                Approximate number of commercial farmers in South Africa
              </div>
            </div>
            <div className="stat-item">
              <div className="stat-num">80%</div>
              <div className="stat-label">
                Of total national agricultural output
              </div>
            </div>
            <div className="stat-item">
              <div className="stat-num">2.8%</div>
              <div className="stat-label">
                Contribution to South Africa's GDP
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="how-it-works">
        <div className="section-inner">
          <p className="section-eyebrow">How it works</p>
          <h2>Three simple steps to smarter farming</h2>
          <div className="steps">
            <div className="step">
              <div className="step-num">01</div>
              <h3>Register your farm</h3>
              <p>
                Create your account and tell us your province and town. We use
                your location to pull the right weather data for your specific
                region.
              </p>
            </div>
            <div className="step">
              <div className="step-num">02</div>
              <h3>Get your recommendations</h3>
              <p>
                Every time you log in, our system fetches real-time weather data
                for your region and generates plain language recommendations for
                the next 15 days.
              </p>
            </div>
            <div className="step">
              <div className="step-num">03</div>
              <h3>Act with confidence</h3>
              <p>
                No interpretation needed. We tell you exactly what to do: delay
                irrigation, protect livestock, plan your planting window. All
                based on what the data says.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="section-inner">
          <h2>Ready to make smarter farming decisions?</h2>
          <p>
            Join South African commercial farmers who make every farming
            decision with confidence.
          </p>
          <button
            className="btn-gold"
            onClick={() => navigate("/login?tab=register")}
          >
            Create your free account
          </button>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-left">
            <span className="footer-logo">AgriSolace</span>
            <p className="footer-tagline">
              Smart farming decisions for South African commercial farmers
            </p>
          </div>
          <div className="footer-middle">
            <p className="footer-nav-title">Navigation</p>
            <ul className="footer-nav">
              <li
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              >
                Home
              </li>
              <li onClick={() => navigate("/login")}>Sign in</li>
              <li onClick={() => navigate("/login?tab=register")}>
                Get started
              </li>
            </ul>
          </div>
          <div className="footer-right">
            <p className="footer-nav-title">Built for South Africa</p>
            <p className="footer-stat">9 provinces covered</p>
            <p className="footer-stat">15-day forecasts</p>
            <p className="footer-stat">Real-time weather data</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 AgriSolace. All rights reserved. Built for South Africa.</p>
        </div>
      </footer>
    </div>
  );
}

export default Landing;
