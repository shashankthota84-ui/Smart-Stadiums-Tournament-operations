import React from 'react';
import { useApp } from '../context/AppContext';
import Card from '../components/UI/Card';
import StatCard from '../components/UI/StatCard';
import Badge from '../components/UI/Badge';
import ProgressBar from '../components/UI/ProgressBar';
import { BarChart3, Zap, Eye, Calendar } from 'lucide-react';
import '../styles/global.css';

const Analytics = () => {
  const { energy } = useApp();

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Arena Performance Analytics</h2>
        <p style={{ color: 'var(--text-muted)' }}>Historical logs, resource consumption graphs, and crowd flow insights.</p>
      </div>

      {/* Stats row */}
      <div className="grid-cols-3">
        <StatCard
          title="Overall Energy Score"
          value={`${energy.energyScore}/100`}
          icon={Zap}
          change="5.2%"
          isPositive={true}
          color="var(--warning)"
        />
        <StatCard
          title="Daily Electricity Usage"
          value={energy.currentDraw}
          icon={Zap}
          color="var(--secondary)"
        />
        <StatCard
          title="Dynamic Utility Mode"
          value={energy.savingStatus}
          icon={Zap}
          color="var(--accent)"
        />
      </div>

      {/* SVG Charts section */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '20px' }}>
        {/* Attendance trend chart (SVG) */}
        <Card title="Championship Attendance Telemetry" subtitle="Scanned attendance rate per matchday">
          <div style={{
            height: '240px',
            position: 'relative',
            marginTop: '20px',
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            padding: '10px 20px',
            backgroundColor: 'rgba(0,0,0,0.15)',
            borderRadius: '8px',
            border: '1px solid var(--border-color)'
          }}>
            {/* SVG Line Graph representation */}
            <svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
              <path
                d="M 50 180 L 150 120 L 250 150 L 350 90 L 450 60 L 550 40"
                fill="none"
                stroke="url(#gradient)"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="var(--primary)" />
                  <stop offset="100%" stopColor="var(--secondary)" />
                </linearGradient>
              </defs>
            </svg>

            {/* Labels */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '40px', position: 'absolute', left: '10px', top: '10px', fontSize: '0.65rem', color: 'var(--text-muted)' }}>
              <span>65k</span>
              <span>45k</span>
              <span>25k</span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', fontSize: '0.75rem', color: 'var(--text-muted)', zIndex: 1, paddingLeft: '30px' }}>
              <span>Match 1</span>
              <span>Match 2</span>
              <span>Match 3</span>
              <span>Match 4</span>
              <span>Match 5</span>
              <span>Match 6</span>
            </div>
          </div>
        </Card>

        {/* Energy Optimization list */}
        <Card title="AI Utility Optimization Logs" subtitle="Sensors dynamically scaling loads">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {energy.optimizations.map((opt, idx) => (
              <div key={idx} style={{
                padding: '12px',
                borderRadius: '8px',
                backgroundColor: 'rgba(255,255,255,0.02)',
                border: '1px solid var(--border-color)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <div>
                  <strong style={{ fontSize: '0.85rem' }}>{opt.system}</strong>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '2px' }}>{opt.action}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ color: 'var(--accent)', fontWeight: 700, fontSize: '0.9rem' }}>-{opt.savings}</span>
                  <p style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Load Saved</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Resource distribution progress */}
      <Card title="Stadium Utility Distribution Grid" subtitle="Live wattage draw details">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '0.85rem' }}>
              <span>HVAC Temperature Control</span>
              <span>{energy.coolingLoad} (43%)</span>
            </div>
            <ProgressBar percentage={43} color="var(--primary)" showLabel={false} />
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '0.85rem' }}>
              <span>Smart LED Pitch & Banner Lighting</span>
              <span>{energy.lightingUsage} (21%)</span>
            </div>
            <ProgressBar percentage={21} color="var(--secondary)" showLabel={false} />
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '0.85rem' }}>
              <span>Other Outlets & Concourse Stalls</span>
              <span>{energy.otherUsage} (36%)</span>
            </div>
            <ProgressBar percentage={36} color="var(--accent)" showLabel={false} />
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Analytics;
