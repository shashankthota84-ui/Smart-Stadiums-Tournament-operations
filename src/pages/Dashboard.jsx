import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import StatCard from '../components/UI/StatCard';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';
import Badge from '../components/UI/Badge';
import {
  Users,
  Activity,
  DollarSign,
  Ticket,
  AlertTriangle,
  CloudSun,
  Timer,
  ArrowRight
} from 'lucide-react';
import '../styles/global.css';

const Dashboard = () => {
  const navigate = useNavigate();
  const { crowd, liveMatches, alerts, weather, tickets } = useApp();

  // Calculations
  const activeAlerts = alerts.filter(a => a.status === 'Active');
  const scannedTicketsCount = tickets.filter(t => t.status === 'Scanned').length;
  const liveMatch = liveMatches[0] || null;

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Top Welcome Title */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Operations Control Centre</h2>
          <p style={{ color: 'var(--text-muted)' }}>Real-time telemetry and predictive AI recommendations.</p>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <Button onClick={() => navigate('/security')} variant="outline" icon={AlertTriangle}>
            Incident Console
          </Button>
          <Button onClick={() => navigate('/crowd')} variant="primary" icon={Users}>
            Crowd Management
          </Button>
        </div>
      </div>

      {/* KPI Stats Row */}
      <div className="grid-cols-4">
        <StatCard
          title="Total Arena Occupancy"
          value={`${crowd.currentOccupancy.toLocaleString()} / ${crowd.totalCapacity.toLocaleString()}`}
          icon={Users}
          change="8.4%"
          isPositive={true}
          color="var(--secondary)"
        />
        <StatCard
          title="Live Active Matches"
          value={liveMatches.filter(m => m.status === 'Live').length}
          icon={Activity}
          color="var(--accent)"
        />
        <StatCard
          title="Revenue (USD)"
          value="$1.24M"
          icon={DollarSign}
          change="12.3%"
          isPositive={true}
          color="var(--warning)"
        />
        <StatCard
          title="Tickets Scanned"
          value={`${scannedTicketsCount} / ${tickets.length}`}
          icon={Ticket}
          color="var(--primary)"
        />
      </div>

      {/* Sub Grids */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }}>
        {/* Live Match & Crowd flow */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {liveMatch && (
            <Card
              title={`Live Match: ${liveMatch.homeTeam} vs ${liveMatch.awayTeam}`}
              subtitle={`${liveMatch.sport} • ${liveMatch.time}`}
              extra={<Badge status="danger">LIVE</Badge>}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-around', padding: '16px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '2.5rem' }}>{liveMatch.homeLogo}</span>
                  <span style={{ fontWeight: 600 }}>{liveMatch.homeTeam}</span>
                  <span style={{ fontSize: '1.8rem', fontWeight: 800 }}>{liveMatch.homeScore}</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Timer size={14} /> Time Elapsed
                  </span>
                  <span style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--secondary)' }}>{liveMatch.time}</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '2.5rem' }}>{liveMatch.awayLogo}</span>
                  <span style={{ fontWeight: 600 }}>{liveMatch.awayTeam}</span>
                  <span style={{ fontSize: '1.8rem', fontWeight: 800 }}>{liveMatch.awayScore}</span>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '16px' }}>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  Attendance: <strong>{liveMatch.attendance.toLocaleString()}</strong>
                </div>
                <Button onClick={() => navigate('/live-match')} variant="outline" icon={ArrowRight}>
                  Match Center
                </Button>
              </div>
            </Card>
          )}

          {/* Crowd Entry Queue prediction */}
          <Card title="AI Crowd Queue Wait Times" subtitle="Sensors estimating gate congestion">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {crowd.gates.map((gate, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px', backgroundColor: 'rgba(255,255,255,0.02)', borderRadius: '8px' }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{gate.name}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Flow Rate: {gate.flowRate}</div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <Badge status={gate.status === 'Optimal' ? 'success' : 'warning'}>
                      {gate.status}
                    </Badge>
                    <span style={{ fontSize: '1.1rem', fontWeight: 700, color: gate.waitTime > 8 ? 'var(--warning)' : 'var(--accent)' }}>
                      {gate.waitTime} min
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Security Alerts Sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Weather Intelligence widget */}
          <Card title="AI Weather Intelligence" subtitle="Roof Control and Precipitation Risk">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <CloudSun style={{ color: 'var(--secondary)' }} size={28} />
                  <div>
                    <span style={{ fontSize: '1.25rem', fontWeight: 700 }}>{weather.temp}</span>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{weather.condition}</p>
                  </div>
                </div>
                <Badge status="success">ROOF OPEN</Badge>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', fontSize: '0.8rem', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '10px' }}>
                <div>Wind Speed: <strong>{weather.windSpeed}</strong></div>
                <div>Rain Prob: <strong>{weather.rainProbability}</strong></div>
              </div>
            </div>
          </Card>

          {/* Security alerts list */}
          <Card title="Active Incident Feed" subtitle={`${activeAlerts.length} issues needing verification`} extra={
            <Button onClick={() => navigate('/security')} variant="outline" style={{ padding: '4px 10px', fontSize: '0.75rem' }}>
              View All
            </Button>
          }>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxHeight: '300px', overflowY: 'auto' }}>
              {activeAlerts.length === 0 ? (
                <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', textAlign: 'center', padding: '20px' }}>No active alerts. Security clear.</div>
              ) : (
                activeAlerts.map((alert) => (
                  <div key={alert.id} style={{
                    padding: '12px',
                    borderRadius: '8px',
                    backgroundColor: 'rgba(255,255,255,0.02)',
                    borderLeft: `3px solid ${alert.severity === 'Danger' ? 'var(--danger)' : 'var(--warning)'}`,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '4px'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontWeight: 600, fontSize: '0.85rem' }}>{alert.type}</span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{alert.time}</span>
                    </div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Location: {alert.location}</span>
                  </div>
                ))
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
