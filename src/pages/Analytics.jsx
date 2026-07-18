import React, { useMemo } from 'react';
import { useApp } from '../context/AppContext';
import Card from '../components/UI/Card';
import StatCard from '../components/UI/StatCard';
import Badge from '../components/UI/Badge';
import ProgressBar from '../components/UI/ProgressBar';
import { BarChart3, Zap, Eye, Calendar, Users, DollarSign, Activity, TrendingUp } from 'lucide-react';
import '../styles/global.css';

const Analytics = () => {
  const { energy } = useApp();

  const popularMatches = useMemo(() => [
    { teams: "Titan FC vs Apex United", attendance: "62,100 Scanned", rating: "9.8 Rating" },
    { teams: "Nebula City vs Zenith Rovers", attendance: "58,420 Scanned", rating: "8.9 Rating" }
  ], []);

  return (
    <main className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Arena Performance Analytics</h2>
        <p style={{ color: 'var(--text-muted)' }}>Historical logs, resource consumption graphs, and crowd flow insights.</p>
      </div>

      {/* KPI Stats Grid - Explicitly featuring requested Metrics */}
      <section className="grid-cols-4" aria-label="Core Performance Metrics">
        <StatCard
          title="Attendance Scanned"
          value="58,420"
          icon={Users}
          change="8.4%"
          isPositive={true}
          color="var(--secondary)"
        />
        <StatCard
          title="Overall Revenue"
          value="$1.24M"
          icon={DollarSign}
          change="12.3%"
          isPositive={true}
          color="var(--warning)"
        />
        <StatCard
          title="Stadium Utilization"
          value="89.8%"
          icon={Activity}
          color="var(--accent)"
        />
        <StatCard
          title="Ticket Growth"
          value="+14.2%"
          icon={TrendingUp}
          isPositive={true}
          color="var(--primary)"
        />
      </section>

      {/* Grid: Popular Matches & Telemetries */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '20px' }}>
        
        {/* Attendance trend chart (SVG) */}
        <section aria-label="Attendance Telemetry Graph">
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
        </section>

        {/* Popular Matches List */}
        <section aria-label="Popular Match Lists">
          <Card title="Popular Match Standings" subtitle="Top matches by guest occupancy rating">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {popularMatches.map((m, idx) => (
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
                    <strong style={{ fontSize: '0.85rem' }}>{m.teams}</strong>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '2px' }}>{m.attendance}</p>
                  </div>
                  <Badge status="success">{m.rating}</Badge>
                </div>
              ))}
            </div>
          </Card>
        </section>
      </div>

      {/* Performance & Flow Telemetry Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        {/* Crowd flow */}
        <Card title="Evacuation Flow Rates" subtitle="Scanners egress flow dynamics">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '0.85rem' }}>
                <span>Current Egress Flow Rate</span>
                <span>340/min (Optimal)</span>
              </div>
              <ProgressBar percentage={78} color="var(--secondary)" showLabel={false} />
            </div>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '0.85rem' }}>
                <span>Match Performance Index</span>
                <span>92/100</span>
              </div>
              <ProgressBar percentage={92} color="var(--accent)" showLabel={false} />
            </div>
          </div>
        </Card>

        {/* Energy Optimization */}
        <Card title="AI Utility Optimization Logs" subtitle="Dynamic load metrics">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {energy.optimizations.slice(0, 2).map((opt, idx) => (
              <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem' }}>
                <span>{opt.system} ({opt.action})</span>
                <strong style={{ color: 'var(--accent)' }}>-{opt.savings}</strong>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </main>
  );
};

export default Analytics;
