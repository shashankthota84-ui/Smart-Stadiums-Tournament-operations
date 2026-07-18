import React, { useState, useCallback, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';
import Badge from '../components/UI/Badge';
import Modal from '../components/UI/Modal';
import { Video, AlertTriangle, Send } from 'lucide-react';
import { escapeHTML, validateText } from '../utils/sanitize';
import '../styles/global.css';

const SecurityCenter = () => {
  const { alerts, addAlert, cameras, setAlerts } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCamera, setSelectedCamera] = useState(null);
  const [type, setType] = useState('Crowd Tension');
  const [severity, setSeverity] = useState('Warning');
  const [location, setLocation] = useState('Gate A Entry Plaza');
  const [details, setDetails] = useState('');
  const [formFeedback, setFormFeedback] = useState('');

  const activeAlerts = useMemo(() => alerts.filter(a => a.status === 'Active'), [alerts]);

  const securityTimeline = useMemo(() => [
    { time: "10:14:05", title: "Crowd swell recorded", desc: "Plaza queue increased at Gate B." },
    { time: "10:02:11", title: "Ground unit dispatched", desc: "Unit Delta dispatched to Block 104 Stand." },
    { time: "09:45:00", title: "Incident resolved", desc: "Parking dispute closed by traffic coordinator." }
  ], []);

  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    if (!validateText(details, 300) || !validateText(location, 80)) {
      setFormFeedback('Invalid report entries. Keep details brief.');
      return;
    }
    const now = new Date();
    const timeStr = now.toTimeString().split(' ')[0];
    
    addAlert({
      type,
      severity,
      location: escapeHTML(location),
      details: escapeHTML(details),
      time: timeStr,
      status: 'Active'
    });

    setIsOpen(false);
    setDetails('');
    setFormFeedback('');
  }, [type, severity, location, details, addAlert]);

  const handleResolveAlert = useCallback((alertId) => {
    setAlerts(prev => prev.map(a => {
      if (a.id === alertId) {
        return { ...a, status: 'Resolved' };
      }
      return a;
    }));
  }, [setAlerts]);

  return (
    <main className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Title */}
      <section style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 800 }}>AI Security Control Hub</h2>
          <p style={{ color: 'var(--text-muted)' }}>Surveillance cameras, incident dispatchers, and risk logs.</p>
        </div>
        <Button onClick={() => setIsOpen(true)} variant="outline" style={{ color: 'var(--danger)', borderColor: 'rgba(239,68,68,0.3)' }} icon={AlertTriangle} ariaLabel="Report Emergency Incident button">
          Trigger Incident Report
        </Button>
      </section>

      {/* Main Grid: Cameras & Alerts */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '20px' }}>
        
        {/* Left Column: Security Feeds Grid */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <Card title="Live Surveillance Telemetries" subtitle="Real-time CCTV stream analysis">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
              {cameras.map((cam) => (
                <div key={cam.id} onClick={() => setSelectedCamera(cam)} style={{
                  cursor: 'pointer',
                  backgroundColor: 'rgba(0,0,0,0.2)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '8px',
                  overflow: 'hidden',
                  position: 'relative'
                }}>
                  <div style={{
                    height: '120px',
                    position: 'relative',
                    overflow: 'hidden',
                    backgroundColor: '#111827',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <div style={{
                      position: 'absolute',
                      top: 0, left: 0, right: 0, bottom: 0,
                      backgroundImage: 'linear-gradient(rgba(18, 18, 18, 0) 50%, rgba(6, 182, 212, 0.15) 50%), linear-gradient(90deg, rgba(18, 18, 18, 0) 50%, rgba(6, 182, 212, 0.15) 50%)',
                      backgroundSize: '15px 15px',
                      pointerEvents: 'none'
                    }} />

                    <div style={{ position: 'absolute', top: '8px', left: '8px', fontSize: '0.65rem', color: '#06B6D4', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Video size={10} aria-hidden="true" /> {cam.id}
                    </div>

                    <div style={{ position: 'absolute', bottom: '8px', left: '8px', fontSize: '0.65rem', color: 'rgba(255,255,255,0.6)' }}>
                      Risk Level: <strong style={{ color: cam.riskScore > 60 ? 'var(--danger)' : 'var(--accent)' }}>{cam.riskScore}%</strong>
                    </div>

                    {cam.status === 'Offline' ? (
                      <div style={{ color: 'var(--danger)', fontSize: '0.75rem', fontWeight: 600 }}>CCTV OFFLINE</div>
                    ) : (
                      <div style={{
                        width: '100%',
                        height: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '0.75rem',
                        color: 'var(--text-muted)',
                        backgroundColor: 'rgba(255, 255, 255, 0.01)'
                      }}>
                        {cam.feedUrl}
                      </div>
                    )}
                  </div>
                  <div style={{ padding: '8px 12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#1E293B' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 600 }}>{cam.name}</span>
                    <Badge status={cam.status === 'Online' ? 'success' : 'danger'}>{cam.status}</Badge>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Right Column: Alerts List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <Card title="Active Incident Registry" subtitle="Active safety updates">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {activeAlerts.length === 0 ? (
                <div style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '30px' }}>
                  No active incidents recorded. Security status optimal.
                </div>
              ) : (
                activeAlerts.map((alert) => (
                  <div key={alert.id} style={{
                    padding: '16px',
                    borderRadius: '8px',
                    backgroundColor: 'rgba(255,255,255,0.02)',
                    borderLeft: `4px solid ${alert.severity === 'Danger' ? 'var(--danger)' : 'var(--warning)'}`,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <strong style={{ fontSize: '0.9rem' }}>{alert.type}</strong>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{alert.time}</span>
                    </div>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{alert.details}</p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(255,255,255,0.04)', paddingTop: '8px', marginTop: '4px' }}>
                      <span style={{ fontSize: '0.75rem' }}>Location: <strong>{alert.location}</strong></span>
                      <Button onClick={() => handleResolveAlert(alert.id)} variant="outline" style={{ padding: '4px 8px', fontSize: '0.7rem' }} ariaLabel="Mark incident resolved">
                        Resolve
                      </Button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </Card>
        </div>
      </div>

      {/* Security Timeline */}
      <section aria-labelledby="timeline-title">
        <Card title="Security Dispatch Timeline" subtitle="Chronological safety logs">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {securityTimeline.map((item, idx) => (
              <div key={idx} style={{ display: 'flex', gap: '12px', paddingBottom: '12px', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--secondary)', fontWeight: 600, width: '70px' }}>{item.time}</span>
                <div>
                  <strong style={{ fontSize: '0.85rem' }}>{item.title}</strong>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '2px' }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </section>

      {/* Manual Trigger incident Modal */}
      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="Trigger Emergency Operations Report">
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label htmlFor="inc-type" style={{ display: 'block', fontSize: '0.85rem', marginBottom: '6px', color: 'var(--text-muted)' }}>Incident Type</label>
            <select
              id="inc-type"
              value={type}
              onChange={e => setType(e.target.value)}
              style={{
                width: '100%',
                padding: '10px',
                backgroundColor: '#1E293B',
                border: '1px solid var(--border-color)',
                borderRadius: '6px',
                color: 'white',
                outline: 'none'
              }}
            >
              <option value="Crowd Swell">Crowd Swell</option>
              <option value="Unattended Bag">Unattended Bag</option>
              <option value="Physical Dispute">Physical Dispute</option>
              <option value="Unauthorized Access">Unauthorized Access</option>
            </select>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <label htmlFor="inc-severity" style={{ display: 'block', fontSize: '0.85rem', marginBottom: '6px', color: 'var(--text-muted)' }}>Severity</label>
              <select
                id="inc-severity"
                value={severity}
                onChange={e => setSeverity(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px',
                  backgroundColor: '#1E293B',
                  border: '1px solid var(--border-color)',
                  borderRadius: '6px',
                  color: 'white',
                  outline: 'none'
                }}
              >
                <option value="Info">Info</option>
                <option value="Warning">Warning</option>
                <option value="Danger">Danger</option>
              </select>
            </div>

            <div>
              <label htmlFor="inc-loc" style={{ display: 'block', fontSize: '0.85rem', marginBottom: '6px', color: 'var(--text-muted)' }}>Location Zone</label>
              <input
                id="inc-loc"
                type="text"
                required
                aria-required="true"
                value={location}
                onChange={e => setLocation(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px',
                  backgroundColor: 'rgba(255,255,255,0.02)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '6px',
                  color: 'white',
                  outline: 'none'
                }}
              />
            </div>
          </div>

          <div>
            <label htmlFor="inc-details" style={{ display: 'block', fontSize: '0.85rem', marginBottom: '6px', color: 'var(--text-muted)' }}>Report Details</label>
            <textarea
              id="inc-details"
              required
              aria-required="true"
              rows={3}
              placeholder="Provide event descriptions and requested dispatcher deployments..."
              value={details}
              onChange={e => setDetails(e.target.value)}
              style={{
                width: '100%',
                padding: '10px',
                backgroundColor: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid var(--border-color)',
                borderRadius: '6px',
                color: 'white',
                outline: 'none',
                resize: 'none',
                fontFamily: 'inherit'
              }}
            />
          </div>

          {formFeedback && (
            <p role="status" style={{ fontSize: '0.85rem', color: 'var(--danger)', textAlign: 'center' }}>{formFeedback}</p>
          )}

          <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '10px' }}>
            <Button onClick={() => setIsOpen(false)} variant="outline">Cancel</Button>
            <Button type="submit" variant="primary" icon={Send}>Broadcast Alert</Button>
          </div>
        </form>
      </Modal>

      {/* CCTV Camera Inspector Modal */}
      <Modal isOpen={selectedCamera !== null} onClose={() => setSelectedCamera(null)} title={selectedCamera?.name || ''}>
        {selectedCamera && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{
              height: '200px',
              backgroundColor: '#0F172A',
              border: '1px solid var(--border-color)',
              borderRadius: '8px',
              position: 'relative',
              overflow: 'hidden',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <div style={{
                position: 'absolute',
                top: 0, left: 0, right: 0, bottom: 0,
                backgroundImage: 'linear-gradient(rgba(18, 18, 18, 0) 50%, rgba(34, 197, 94, 0.1) 50%)',
                backgroundSize: '10px 10px',
                pointerEvents: 'none'
              }} />
              <div style={{ color: 'var(--accent)', fontWeight: 600 }}>FEED ENCRYPTED // AI SURVEILLANCE COMPLIANT</div>
            </div>

            <div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>TELEMETRY READINGS</span>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div style={{ padding: '10px', backgroundColor: 'rgba(255,255,255,0.02)', borderRadius: '6px' }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Threat Score:</span>
                  <p style={{ fontWeight: 600, color: selectedCamera.riskScore > 60 ? 'var(--danger)' : 'var(--accent)' }}>{selectedCamera.riskScore}%</p>
                </div>
                <div style={{ padding: '10px', backgroundColor: 'rgba(255,255,255,0.02)', borderRadius: '6px' }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Status:</span>
                  <p style={{ fontWeight: 600, color: 'var(--secondary)' }}>{selectedCamera.status}</p>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '10px' }}>
              <Button onClick={() => setSelectedCamera(null)} variant="primary">Close Diagnostics</Button>
            </div>
          </div>
        )}
      </Modal>
    </main>
  );
};

export default SecurityCenter;
