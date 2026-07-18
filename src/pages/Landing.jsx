import React, { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Trophy, Users, Shield, Cpu, ArrowRight, Mail, Phone, MapPin } from 'lucide-react';
import Button from '../components/UI/Button';
import Card from '../components/UI/Card';
import { escapeHTML, validateText } from '../utils/sanitize';
import '../styles/global.css';

const Landing = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [feedback, setFeedback] = useState('');

  const handleContactSubmit = useCallback((e) => {
    e.preventDefault();
    if (!validateText(email, 80) || !validateText(message, 500)) {
      setFeedback('Invalid contact fields. Please input valid details.');
      return;
    }
    const safeEmail = escapeHTML(email);
    const safeMsg = escapeHTML(message);
    
    // Process contact query
    setFeedback(`Thank you! Request recorded for ${safeEmail}.`);
    setEmail('');
    setMessage('');
  }, [email, message]);

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#090D1A',
      backgroundImage: `radial-gradient(circle at 50% 20%, rgba(37, 99, 235, 0.15) 0%, transparent 50%),
                        radial-gradient(circle at 10% 80%, rgba(6, 182, 212, 0.12) 0%, transparent 40%)`,
      color: '#fff',
      paddingBottom: '60px',
      overflowX: 'hidden'
    }}>
      {/* Top Navbar */}
      <header role="banner" style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '24px 20px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '10px',
            background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 'bold',
            fontSize: '1.25rem'
          }}>
            S
          </div>
          <div>
            <h1 style={{ fontSize: '1.1rem', fontWeight: 800, margin: 0 }}>SmartArena AI</h1>
            <p style={{ fontSize: '0.65rem', color: 'var(--secondary)', letterSpacing: '1px', textTransform: 'uppercase', margin: 0 }}>Stadium OS</p>
          </div>
        </div>

        <nav aria-label="Main Navigation">
          <Button onClick={() => navigate('/dashboard')} variant="outline" ariaLabel="Enter Operations Console">
            Enter Console
          </Button>
        </nav>
      </header>

      <main>
        {/* Hero Section */}
        <section aria-labelledby="hero-title" style={{
          maxWidth: '1200px',
          margin: '60px auto 0',
          padding: '0 20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '40px',
          flexWrap: 'wrap'
        }}>
          <div style={{ flex: '1 1 500px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              backgroundColor: 'rgba(37, 99, 235, 0.12)',
              border: '1px solid rgba(37, 99, 235, 0.25)',
              padding: '6px 14px',
              borderRadius: '999px',
              fontSize: '0.8rem',
              color: 'var(--secondary)',
              fontWeight: 600,
              alignSelf: 'flex-start'
            }}>
              <Sparkles size={14} /> Next-Gen Crowd & Venue Orchestration
            </div>

            <h2 id="hero-title" style={{
              fontSize: '3.5rem',
              fontWeight: 800,
              lineHeight: 1.15,
              background: 'linear-gradient(135deg, #FFF 30%, var(--secondary) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              The Future of Intelligent Stadium Management
            </h2>

            <p style={{ fontSize: '1.05rem', color: 'var(--text-muted)', maxWidth: '500px', lineHeight: 1.6 }}>
              Empower stadium operators with live telemetry, AI crowd prediction, predictive safety responses, and state-of-the-art event analytics.
            </p>

            <div style={{ display: 'flex', gap: '16px', marginTop: '12px' }}>
              <Button onClick={() => navigate('/dashboard')} variant="primary" ariaLabel="Launch Control Hub button" style={{ padding: '14px 28px', fontSize: '1rem' }}>
                Launch Control Hub
              </Button>
              <Button onClick={() => navigate('/tournaments')} variant="outline" ariaLabel="View Schedule list button" style={{ padding: '14px 28px', fontSize: '1rem' }}>
                View Schedule
              </Button>
            </div>
          </div>

          {/* Stadium Illustration Wrapper */}
          <div style={{
            flex: '1 1 450px',
            display: 'flex',
            justifyContent: 'center',
            position: 'relative'
          }}>
            <div style={{
              width: '100%',
              maxWidth: '450px',
              height: '320px',
              borderRadius: '24px',
              background: 'linear-gradient(135deg, rgba(30, 41, 59, 0.6) 0%, rgba(15, 23, 42, 0.8) 100%)',
              border: '1px solid var(--border-color)',
              boxShadow: '0 24px 50px rgba(0,0,0,0.6)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              padding: '24px',
              position: 'relative',
              overflow: 'hidden'
            }}>
              {/* Glowing Stadium Pitch */}
              <div style={{
                width: '280px',
                height: '160px',
                borderRadius: '90px',
                border: '2px dashed var(--secondary)',
                background: 'radial-gradient(ellipse, rgba(6, 182, 212, 0.25) 0%, transparent 70%)',
                position: 'relative',
                boxShadow: '0 0 30px rgba(6, 182, 212, 0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                animation: 'pulseBorder 3s infinite'
              }}>
                <div style={{
                  width: '100px',
                  height: '100px',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '50%'
                }} />
              </div>

              {/* Simulated Live telemetry points */}
              <div style={{
                position: 'absolute',
                top: '40px',
                left: '60px',
                backgroundColor: 'var(--accent)',
                padding: '6px 12px',
                borderRadius: '8px',
                fontSize: '0.7rem',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                boxShadow: '0 4px 12px rgba(34, 197, 94, 0.3)'
              }}>
                <span style={{ width: '6px', height: '6px', backgroundColor: '#fff', borderRadius: '50%', display: 'inline-block' }} />
                VIP Gates: Optimal
              </div>

              <div style={{
                position: 'absolute',
                bottom: '50px',
                right: '40px',
                backgroundColor: 'var(--warning)',
                padding: '6px 12px',
                borderRadius: '8px',
                fontSize: '0.7rem',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                boxShadow: '0 4px 12px rgba(245, 158, 11, 0.3)'
              }}>
                <span style={{ width: '6px', height: '6px', backgroundColor: '#fff', borderRadius: '50%', display: 'inline-block' }} />
                Queue B: 12 min
              </div>
            </div>
          </div>
        </section>

        {/* Statistics Section */}
        <section aria-label="Key Arena Metrics" style={{ maxWidth: '1200px', margin: '80px auto 0', padding: '0 20px' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '24px'
          }}>
            <Card className="text-center" style={{ padding: '32px' }}>
              <h4 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--secondary)' }}>99.9%</h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '8px' }}>Security Uptime</p>
            </Card>
            <Card className="text-center" style={{ padding: '32px' }}>
              <h4 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--secondary)' }}>&lt; 4m</h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '8px' }}>Avg Gate Waiting Time</p>
            </Card>
            <Card className="text-center" style={{ padding: '32px' }}>
              <h4 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--secondary)' }}>30%</h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '8px' }}>Energy Saved Score</p>
            </Card>
            <Card className="text-center" style={{ padding: '32px' }}>
              <h4 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--secondary)' }}>65k+</h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '8px' }}>Simultaneous Capacity</p>
            </Card>
          </div>
        </section>

        {/* Features Grid */}
        <section aria-labelledby="features-title" style={{ maxWidth: '1200px', margin: '100px auto 0', padding: '0 20px' }}>
          <div style={{ textAlign: 'center', marginBottom: '50px' }}>
            <h3 id="features-title" style={{ fontSize: '2rem', fontWeight: 800 }}>Engineered for Enterprise Stadium Operations</h3>
            <p style={{ color: 'var(--text-muted)', marginTop: '8px' }}>Harnessing the power of sensors, video feeds, and smart queue analysis.</p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '24px'
          }}>
            <Card title="Live Crowd Telemetry" subtitle="AI Density Analysis">
              <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start', marginTop: '10px' }}>
                <Users style={{ color: 'var(--secondary)', flexShrink: 0 }} size={24} aria-hidden="true" />
                <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                  Track ingress and egress times automatically. Instantly detect anomalies, gridlocks, or crowd swell risk alerts.
                </p>
              </div>
            </Card>

            <Card title="Smart Operations Map" subtitle="Full Facility Control">
              <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start', marginTop: '10px' }}>
                <Cpu style={{ color: 'var(--secondary)', flexShrink: 0 }} size={24} aria-hidden="true" />
                <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                  Configure parking bays, medical bays, rest areas, VIP suites, and main entrances under a single cohesive dashboard.
                </p>
              </div>
            </Card>

            <Card title="Incident Response Hub" subtitle="Threat Risk Assessment">
              <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start', marginTop: '10px' }}>
                <Shield style={{ color: 'var(--secondary)', flexShrink: 0 }} size={24} aria-hidden="true" />
                <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                  Instantly trigger security unit dispatches, track online cameras, and run AI predictions on unattended packages.
                </p>
              </div>
            </Card>
          </div>
        </section>

        {/* Contact Section */}
        <section aria-labelledby="contact-title" style={{ maxWidth: '600px', margin: '100px auto 0', padding: '0 20px' }}>
          <Card title="Contact Operations Control" subtitle="Send an inquiry or system override notice">
            <form onSubmit={handleContactSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginTop: '12px' }}>
              <div>
                <label htmlFor="contact-email" style={{ display: 'block', fontSize: '0.85rem', marginBottom: '6px', color: 'var(--text-muted)' }}>Email Address</label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  aria-required="true"
                  placeholder="name@venue.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px',
                    backgroundColor: 'rgba(255, 255, 255, 0.02)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '6px',
                    color: 'white',
                    outline: 'none'
                  }}
                />
              </div>

              <div>
                <label htmlFor="contact-msg" style={{ display: 'block', fontSize: '0.85rem', marginBottom: '6px', color: 'var(--text-muted)' }}>Message</label>
                <textarea
                  id="contact-msg"
                  required
                  aria-required="true"
                  rows={4}
                  placeholder="Details of inquiry..."
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px',
                    backgroundColor: 'rgba(255, 255, 255, 0.02)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '6px',
                    color: 'white',
                    outline: 'none',
                    resize: 'none'
                  }}
                />
              </div>

              <Button type="submit" variant="primary" ariaLabel="Submit contact form button">
                Submit Inquiry
              </Button>

              {feedback && (
                <p role="status" style={{ fontSize: '0.85rem', color: feedback.includes('Thank') ? 'var(--accent)' : 'var(--danger)', marginTop: '8px', textAlign: 'center' }}>
                  {feedback}
                </p>
              )}
            </form>
          </Card>
        </section>
      </main>

      {/* Footer */}
      <footer role="contentinfo" style={{
        maxWidth: '1200px',
        margin: '100px auto 0',
        padding: '24px 20px',
        borderTop: '1px solid rgba(255, 255, 255, 0.05)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '20px',
        fontSize: '0.85rem',
        color: 'var(--text-muted)'
      }}>
        <div>© 2026 SmartArena AI. All rights reserved.</div>
        <div style={{ display: 'flex', gap: '20px' }}>
          <span style={{ cursor: 'pointer' }}>Privacy Policy</span>
          <span style={{ cursor: 'pointer' }}>Terms of Service</span>
          <span style={{ cursor: 'pointer' }}>API Docs</span>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
