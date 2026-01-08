import { Phone, Mail, Facebook, Instagram, Linkedin, X as Twitter } from 'lucide-react'
import './App.css'

function App() {
  return (
    <div className="app-container">
      {/* Animated gradient background */}
      <div className="gradient-bg">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
      </div>

      {/* Profile Card */}
      <div className="profile-card">
        {/* Decorative background shape */}
        <div className="card-decoration">
          <svg viewBox="0 0 400 300" preserveAspectRatio="none" className="decoration-svg">
            <path 
              d="M0,0 L180,0 Q220,150 180,300 L0,300 Z" 
              fill="url(#decorationGradient)"
            />
            <defs>
              <linearGradient id="decorationGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgba(99, 102, 241, 0.15)" />
                <stop offset="100%" stopColor="rgba(139, 92, 246, 0.08)" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Glass overlay effect */}
        <div className="card-glass-effect"></div>
        
        <div className="card-content">
          {/* Left Section - Avatar */}
          <div className="card-left">
            <div className="avatar-container">
              <div className="avatar-ring">
                <img 
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=300&fit=crop&crop=face" 
                  alt="Sasha Sams" 
                  className="avatar-image"
                />
              </div>
            </div>
          </div>

          {/* Right Section - Content */}
          <div className="card-right">
            {/* Top Row - Actions */}
            <div className="card-top-row">
              <div className="action-buttons-desktop">
                <button className="btn btn-secondary">
                  <span>Apply now</span>
                </button>
                <button className="btn btn-ghost">
                  <Mail size={16} />
                  <span>Contact</span>
                </button>
              </div>
            </div>

            {/* Profile Info Section */}
            <div className="profile-section">
              <div className="profile-main">
                <div className="profile-info">
                  <h1 className="profile-name">Sasha Sams</h1>
                  <div className="profile-credentials">
                    <span className="credential">NMLS #320775</span>
                  </div>
                </div>

                {/* Contact Info */}
                <div className="contact-info">
                  <div className="contact-item">
                    <Phone size={14} className="contact-icon" />
                    <span className="contact-value">(704) 323-1235</span>
                  </div>
                  <div className="contact-item">
                    <Mail size={14} className="contact-icon" />
                    <span className="contact-value">sasha.sams@example.com</span>
                  </div>
                </div>
              </div>

              {/* Right side actions */}
              <div className="profile-actions">
                <div className="social-links">
                  <a href="#" className="social-link" aria-label="Facebook">
                    <Facebook size={16} />
                  </a>
                  <a href="#" className="social-link" aria-label="Instagram">
                    <Instagram size={16} />
                  </a>
                  <a href="#" className="social-link" aria-label="LinkedIn">
                    <Linkedin size={16} />
                  </a>
                  <a href="#" className="social-link" aria-label="Twitter">
                    <Twitter size={16} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="card-content-mobile">
          <div className="mobile-header">
            <div className="avatar-container">
              <div className="avatar-ring">
                <img 
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=300&fit=crop&crop=face" 
                  alt="Sasha Sams" 
                  className="avatar-image"
                />
              </div>
            </div>
            <div className="social-links">
              <a href="#" className="social-link" aria-label="Facebook">
                <Facebook size={16} />
              </a>
              <a href="#" className="social-link" aria-label="Instagram">
                <Instagram size={16} />
              </a>
              <a href="#" className="social-link" aria-label="LinkedIn">
                <Linkedin size={16} />
              </a>
              <a href="#" className="social-link" aria-label="Twitter">
                <Twitter size={16} />
              </a>
            </div>
          </div>

          <div className="profile-info">
            <h1 className="profile-name">Sasha Sams</h1>
            <div className="profile-credentials">
              <span className="credential">NMLS #320775</span>
            </div>
          </div>

          <div className="contact-info-mobile">
            <div className="contact-item">
              <Phone size={14} className="contact-icon" />
              <span className="contact-value">(704) 323-1235</span>
            </div>
            <div className="contact-item">
              <Mail size={14} className="contact-icon" />
              <span className="contact-value">sasha.sams@example.com</span>
            </div>
          </div>

          <div className="action-buttons-mobile">
            <button className="btn btn-primary-mobile">
              <span>Apply now</span>
            </button>
            <button className="btn btn-ghost-mobile">
              <span>Contact</span>
            </button>
          </div>
        </div>
      </div>

    </div>
  )
}

export default App
