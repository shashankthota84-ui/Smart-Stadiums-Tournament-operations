import React from 'react';
import { useApp } from '../context/AppContext';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';
import { Save, Settings as SettingsIcon, Shield, Sliders } from 'lucide-react';
import '../styles/global.css';

const Settings = () => {
  const { settings, updateSetting } = useApp();

  const handleSave = () => {
    alert("SmartArena configurations dispatched successfully.");
  };

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Arena System Settings</h2>
        <p style={{ color: 'var(--text-muted)' }}>Configure micro-climate systems, automated security gates, and energy thresholds.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '20px' }}>
        {/* Settings options */}
        <Card title="Retractable Roof & HVAC Controls" subtitle="Facility climate parameters">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginTop: '10px' }}>
            {/* Roof */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <strong style={{ fontSize: '0.95rem' }}>Retractable Roof Status</strong>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Toggles open/close roof coordinates</p>
              </div>
              <select
                value={settings.roofStatus}
                onChange={e => updateSetting('roofStatus', e.target.value)}
                style={{
                  padding: '8px 12px',
                  backgroundColor: '#1E293B',
                  border: '1px solid var(--border-color)',
                  borderRadius: '6px',
                  color: 'white',
                  outline: 'none'
                }}
              >
                <option value="Open">Open (Standard)</option>
                <option value="Closed">Closed (Rain/Storm Mode)</option>
              </select>
            </div>

            {/* AI Security */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '16px' }}>
              <div>
                <strong style={{ fontSize: '0.95rem' }}>AI Threat Mitigation</strong>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Automate auxiliary gate redirect dispatchers</p>
              </div>
              <select
                value={settings.aiSecurityMode}
                onChange={e => updateSetting('aiSecurityMode', e.target.value)}
                style={{
                  padding: '8px 12px',
                  backgroundColor: '#1E293B',
                  border: '1px solid var(--border-color)',
                  borderRadius: '6px',
                  color: 'white',
                  outline: 'none'
                }}
              >
                <option value="Automated">Automated Dispatch</option>
                <option value="Manual">Manual Approval Required</option>
              </select>
            </div>

            {/* HVAC */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '16px' }}>
              <div>
                <strong style={{ fontSize: '0.95rem' }}>HVAC Target Temperature</strong>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Dome interior climate target settings</p>
              </div>
              <input
                type="text"
                value={settings.hvacTargetTemp}
                onChange={e => updateSetting('hvacTargetTemp', e.target.value)}
                style={{
                  padding: '8px 12px',
                  width: '80px',
                  backgroundColor: 'rgba(255,255,255,0.02)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '6px',
                  color: 'white',
                  textAlign: 'center',
                  outline: 'none'
                }}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '16px' }}>
              <Button onClick={handleSave} variant="primary" icon={Save}>
                Save System Settings
              </Button>
            </div>
          </div>
        </Card>

        {/* System Diagnostics */}
        <Card title="Operational Systems Health" subtitle="AI node status logs">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginTop: '10px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
              <span>Camera Analytics Engine</span>
              <strong style={{ color: 'var(--accent)' }}>Active (100%)</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
              <span>Gate Pressure Sensors</span>
              <strong style={{ color: 'var(--accent)' }}>Active (99.8%)</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
              <span>Weather Telemetry Uplink</span>
              <strong style={{ color: 'var(--accent)' }}>Active (100%)</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
              <span>Power Grid Optimizer</span>
              <strong style={{ color: 'var(--accent)' }}>Active (100%)</strong>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Settings;
