import React from 'react';
import './App.css';

function App() {
  return (
    <div className="layout-container">
      {/* Header */}
      <header className="header">
        <div className="container">
          <div className="logo">
            <img src="/assets/logo.svg" alt="Tandem Logo" className="logo-img" />
            <h2 className="logo-text">Tandem</h2>
          </div>
          <nav className="nav">
            <a href="#problem">Problem</a>
            <a href="#solution">Solution</a>
            <a href="#features">Features</a>
            <a href="#waitlist">Join Waitlist</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">Stop building alone. Team up, code live, and ship projects that prove your skills.</h1>
            <p className="hero-subtitle">Join weekly challenges, get matched with teammates, and build real projects. Tandem turns your work into a live portfolio—automatically.</p>
            <div className="hero-buttons">
              <a href="#waitlist" className="btn btn-primary">Join the Waitlist</a>
              <a href="#features" className="btn btn-secondary">Learn More</a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-shape shape-1"></div>
            <div className="hero-shape shape-2"></div>
            <div className="hero-shape shape-3"></div>
            <div className="hero-shape shape-4"></div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section id="problem" className="problem">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">The friction in modern teamwork</h2>
          </div>
          <div className="problem-grid">
            <div className="problem-card">
              <div className="problem-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none" />
                  <circle cx="12" cy="12" r="4" fill="currentColor" />
                  <path d="M8 12h8" stroke="currentColor" strokeWidth="2" />
                </svg>
              </div>
              <p className="problem-description">GitHub, Discord, Notion, Trello… your team is everywhere, your focus is nowhere.</p>
            </div>
            <div className="problem-card">
              <div className="problem-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none" />
                  <path d="M8 12h8M12 8v8" stroke="currentColor" strokeWidth="2" />
                </svg>
              </div>
              <p className="problem-description">When tools don't talk, you waste hours connecting the dots.</p>
            </div>
            <div className="problem-card">
              <div className="problem-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none" />
                  <circle cx="8" cy="10" r="2" fill="currentColor" />
                  <circle cx="16" cy="10" r="2" fill="currentColor" />
                  <path d="M8 16c2-2 4-2 8 0" stroke="currentColor" strokeWidth="2" />
                </svg>
              </div>
              <p className="problem-description">Progress gets lost in DMs and side-chats. It's hard to see the big picture.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section id="solution" className="solution">
        <div className="container">
          <div className="solution-content">
            <h2 className="section-title">One home for your team, your code, and your progress.</h2>
            <p className="section-subtitle">Tandem brings your projects, teammates, and portfolio into one flow — from idea to ship.</p>
            <div className="solution-features">
              <div className="feature-item">
                <div className="feature-icon">✓</div>
                <div className="feature-content">
                  <h3>Team Formation</h3>
                  <p>AI matches you with people who balance your skills</p>
                </div>
              </div>
              <div className="feature-item">
                <div className="feature-icon">✓</div>
                <div className="feature-content">
                  <h3>Real-time Collaboration</h3>
                  <p>Chat, tasks, and notes — no more tool-switching</p>
                </div>
              </div>
              <div className="feature-item">
                <div className="feature-icon">✓</div>
                <div className="feature-content">
                  <h3>Portfolio Publishing</h3>
                  <p>Every project becomes a portfolio page. No extra work</p>
                </div>
              </div>
              <div className="feature-item">
                <div className="feature-icon">✓</div>
                <div className="feature-content">
                  <h3>Gamification</h3>
                  <p>Earn streaks, badges, and proof you're leveling up</p>
                </div>
              </div>
            </div>
          </div>
          <div className="solution-visual">
            <img src="/assets/tandem-dashboard.png" alt="Tandem shared workspace interface" className="solution-image" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Everything you need to stay in sync</h2>
            <p className="section-subtitle">Tandem is packed with features to supercharge your collaboration.</p>
          </div>
          <div className="features-grid">
            <div className="feature-card">
              <h3 className="feature-title">Weekly Challenges</h3>
              <p className="feature-description">Pick a challenge, form a team, and ship something real in 7 days</p>
            </div>
            <div className="feature-card">
              <h3 className="feature-title">Team Finder</h3>
              <p className="feature-description">AI matches you with people who balance your skills</p>
            </div>
            <div className="feature-card">
              <h3 className="feature-title">Real-time Workspace</h3>
              <p className="feature-description">Chat, tasks, and notes — no more tool-switching</p>
            </div>
            <div className="feature-card">
              <h3 className="feature-title">Portfolio Auto-publish</h3>
              <p className="feature-description">Every project becomes a portfolio page. No extra work</p>
            </div>
            <div className="feature-card">
              <h3 className="feature-title">Gamification</h3>
              <p className="feature-description">Earn streaks, badges, and proof you're leveling up</p>
            </div>
            <div className="feature-card">
              <h3 className="feature-title">GitHub Integration</h3>
              <p className="feature-description">Your commits sync automatically. No copy-paste</p>
            </div>
          </div>
        </div>
      </section>

      {/* Waitlist Section */}
      <section id="waitlist" className="waitlist">
        <div className="container">
          <div className="waitlist-content">
            <h2 className="section-title">Join the first 1,500 developers shaping Tandem. Get early access + exclusive perks.</h2>
            <p className="section-subtitle">Be part of the first 1,500 devs shaping the future of Tandem.</p>
            <form id="waitlist-form" className="waitlist-form">
              <div className="form-group">
                <input type="email" id="email" name="email" placeholder="Enter your email" required />
                <button type="submit" className="btn btn-primary">Join Waitlist</button>
              </div>
              <div id="form-message" className="form-message"></div>
            </form>
            <div className="waitlist-stats">
              <div className="stat-item">
                <span className="stat-number" id="waitlist-count">1,247</span>
                <span className="stat-label">Developers on the waitlist</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">100K+</span>
                <span className="stat-label">Potential ARR</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">4</span>
                <span className="stat-label">Months in development</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-logo">
              <img src="/assets/logo.svg" alt="Tandem Logo" className="footer-logo-img" />
              <h2 className="footer-logo-text">Tandem</h2>
            </div>
            <div className="footer-links">
              <a href="#problem">Problem</a>
              <a href="#solution">Solution</a>
              <a href="#features">Features</a>
              <a href="#waitlist">Join Waitlist</a>
            </div>
            <p className="footer-copyright">© 2025 Tandem. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;