import React, { useMemo } from 'react';
import { useApp } from '../context/AppContext';
import Card from '../components/UI/Card';
import Badge from '../components/UI/Badge';
import ProgressBar from '../components/UI/ProgressBar';
import { Users, LogOut, LogIn } from 'lucide-react';
import '../styles/global.css';

const CrowdMonitoring = () => {
  const { crowd } = useApp();

  const entryGates = useMemo(() => crowd.gates.slice(0, 2), [crowd.gates]);
  const exitGates = useMemo(() => [
    { name: "Gate E1 (Exit North)", flowRate: "90/min", status: "Optimal", waitTime: 1 },
    { name: "Gate E2 (Exit South)", flowRate: "110/min", status: "Optimal", waitTime: 2 }
  ], []);

  return (
    <main className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Crowd Telemetry & Gates</h2>
        <p style={{ color: 'var(--text-muted)' }}>AI-driven density analysis, wait times, and layout bottlenecks.</p>
      </div>

      {/* Main Occupancy KPI Grid */}
      <section className="grid-cols-3" aria-label="Key Crowd Metrics">
        <Card title="Current Arena Density" subtitle="Active seating stands occupancy">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', padding: '10px 0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <span style={{ fontSize: '2.5rem', fontWeight: 800 }}>{crowd.occupancyPercentage}%</span>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                {crowd.currentOccupancy.toLocaleString()} / {crowd.totalCapacity.toLocaleString()}
              </span>
            </div>
            <ProgressBar percentage={crowd.occupancyPercentage} color="linear-gradient(90deg, var(--secondary), var(--accent))" showLabel={false} />
          </div>
        </Card>

        <Card title="Predicted Ingress Peak" subtitle="Estimated final attendance volume">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', padding: '10px 0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <span style={{ fontSize: '2.5rem', fontWeight: 800 }}>{crowd.predictedFinalOccupancy.toLocaleString()}</span>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Seats total</span>
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Confidence Level: <strong style={{ color: 'var(--accent)' }}>96.4% Accuracy</strong>
            </div>
          </div>
        </Card>

        <Card title="Operational Risk Index" subtitle="Safety hazard thresholds">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', padding: '10px 0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <span style={{ fontSize: '2.5rem', fontWeight: 800, color: crowd.riskLevel === 'Low' ? 'var(--accent)' : 'var(--warning)' }}>
                {crowd.riskLevel}
              </span>
              <Badge status={crowd.riskLevel === 'Low' ? 'success' : 'warning'}>NORMAL</Badge>
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              No critical bottlenecks detected.
            </div>
          </div>
        </Card>
      </section>

      {/* Heatmap and Gate lists layout */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1.5fr', gap: '20px' }}>
        {/* Heat Map Simulation */}
        <section aria-label="Interactive Crowd Heatmap">
          <Card title="Interactive Crowd Heatmap" subtitle="Sensor-detected density layers">
            <div style={{
              height: '350px',
              backgroundColor: '#090D1A',
              borderRadius: '12px',
              border: '1px solid var(--border-color)',
              position: 'relative',
              overflow: 'hidden',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              {/* Visual Schematic Stadium footprint */}
              <div style={{
                width: '280px',
                height: '180px',
                border: '2px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '50%',
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <div style={{ width: '120px', height: '80px', border: '1px dashed rgba(255, 255, 255, 0.08)', borderRadius: '50%' }} />
                <div style={{ position: 'absolute', top: '-25px', left: '50%', transform: 'translateX(-50%)', fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase' }}>North Stand</div>
                <div style={{ position: 'absolute', bottom: '-25px', left: '50%', transform: 'translateX(-50%)', fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase' }}>South Stand</div>
                <div style={{ position: 'absolute', left: '-50px', top: '50%', transform: 'translateY(-50%)', fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase' }}>West Gate</div>
                <div style={{ position: 'absolute', right: '-50px', top: '50%', transform: 'translateY(-50%)', fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase' }}>East Gate</div>
              </div>

              {/* Render absolute heatmap points */}
              {crowd.heatMapPoints.map((pt, idx) => (
                <div key={idx} style={{
                  position: 'absolute',
                  left: `${pt.x}%`,
                  top: `${pt.y}%`,
                  width: '60px',
                  height: '60px',
                  borderRadius: '50%',
                  background: `radial-gradient(circle, rgba(${pt.value > 80 ? '239, 68, 68' : pt.value > 60 ? '245, 158, 11' : '34, 197, 94'}, 0.35) 0%, transparent 70%)`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transform: 'translate(-50%, -50%)',
                  animation: 'pulseBorder 2.5s infinite'
                }}>
                  <div style={{
                    backgroundColor: pt.value > 80 ? 'var(--danger)' : pt.value > 60 ? 'var(--warning)' : 'var(--accent)',
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%'
                  }} />
                  {/* Micro tooltip */}
                  <div style={{
                    position: 'absolute',
                    bottom: '12px',
                    backgroundColor: 'rgba(15,23,42,0.85)',
                    padding: '2px 6px',
                    borderRadius: '4px',
                    fontSize: '0.6rem',
                    whiteSpace: 'nowrap',
                    border: '1px solid rgba(255,255,255,0.1)'
                  }}>
                    {pt.label} ({pt.value}%)
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </section>

        {/* Gate wait times (divided by Entry and Exit) */}
        <section aria-label="Ingress & Egress Gate Telemetries" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Entry Gates */}
          <Card title="Entry Gates Ingress" subtitle="Active scanners wait queues">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {entryGates.map((gate, idx) => (
                <div key={idx} style={{
                  padding: '10px',
                  borderRadius: '8px',
                  backgroundColor: 'rgba(255,255,255,0.02)',
                  border: '1px solid var(--border-color)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <div>
                    <span style={{ fontSize: '0.85rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <LogIn size={12} style={{ color: 'var(--secondary)' }} /> {gate.name}
                    </span>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Flow: {gate.flowRate}</span>
                  </div>
                  <span style={{ fontSize: '0.9rem', fontWeight: 700, color: gate.waitTime > 8 ? 'var(--warning)' : 'var(--accent)' }}>
                    {gate.waitTime}m wait
                  </span>
                </div>
              ))}
            </div>
          </Card>

          {/* Exit Gates */}
          <Card title="Exit Gates Egress" subtitle="Safe flow evacuation status">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {exitGates.map((gate, idx) => (
                <div key={idx} style={{
                  padding: '10px',
                  borderRadius: '8px',
                  backgroundColor: 'rgba(255,255,255,0.02)',
                  border: '1px solid var(--border-color)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <div>
                    <span style={{ fontSize: '0.85rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <LogOut size={12} style={{ color: 'var(--accent)' }} /> {gate.name}
                    </span>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Flow: {gate.flowRate}</span>
                  </div>
                  <span style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--accent)' }}>
                    {gate.waitTime}m wait
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </section>
      </div>

      {/* Congestion Zones Table */}
      <section aria-label="Congested Zones">
        <Card title="High Congestion Zones Analytics" subtitle="AI detection of flow rate bottleneck alerts">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {crowd.congestionZones.map((z, idx) => (
              <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 16px', backgroundColor: 'rgba(255,255,255,0.01)', borderLeft: `3px solid ${z.risk === 'High' ? 'var(--danger)' : z.risk === 'Medium' ? 'var(--warning)' : 'var(--accent)'}`, borderRadius: '6px' }}>
                <div>
                  <strong style={{ fontSize: '0.9rem' }}>{z.zone}</strong>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Crowd Level: {z.level}</p>
                </div>
                <Badge status={z.risk === 'High' ? 'danger' : z.risk === 'Medium' ? 'warning' : 'success'}>
                  {z.risk} Risk
                </Badge>
              </div>
            ))}
          </div>
        </Card>
      </section>
    </main>
  );
};

export default CrowdMonitoring;
