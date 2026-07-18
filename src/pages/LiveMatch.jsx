import React from 'react';
import { useApp } from '../context/AppContext';
import Card from '../components/UI/Card';
import Badge from '../components/UI/Badge';
import ProgressBar from '../components/UI/ProgressBar';
import { Trophy, ShieldAlert, Award } from 'lucide-react';
import '../styles/global.css';

const LiveMatch = () => {
  const { liveMatches } = useApp();
  const match = liveMatches[0] || null;

  if (!match) {
    return (
      <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
        No active matches are currently broadcasted. Check Tournaments list.
      </div>
    );
  }

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Live Match Centre</h2>
        <p style={{ color: 'var(--text-muted)' }}>Broadcasting real-time performance indices, lineups, and match timelines.</p>
      </div>

      {/* Main Scoreboard Banner */}
      <div className="glass-card" style={{
        background: 'linear-gradient(135deg, rgba(30, 41, 59, 0.8) 0%, rgba(15, 23, 42, 0.95) 100%)',
        padding: '30px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Glow lights */}
        <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: '200px', height: '100px', background: 'radial-gradient(ellipse, rgba(37,99,235,0.2) 0%, transparent 70%)' }} />

        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '12px' }}>
          <Badge status="danger">LIVE TRANSMISSION</Badge>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '60px', margin: '20px 0' }}>
          {/* Home team */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '180px' }}>
            <span style={{ fontSize: '3.5rem', marginBottom: '8px' }}>{match.homeLogo}</span>
            <span style={{ fontSize: '1.4rem', fontWeight: 700 }}>{match.homeTeam}</span>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>HOME</span>
          </div>

          {/* Scores */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <span style={{ fontSize: '4.5rem', fontWeight: 900, letterSpacing: '4px' }}>
              {match.homeScore} - {match.awayScore}
            </span>
            <div style={{
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
              padding: '6px 16px',
              borderRadius: '20px',
              fontSize: '1rem',
              fontWeight: 600,
              color: 'var(--secondary)'
            }}>
              {match.time}
            </div>
          </div>

          {/* Away Team */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '180px' }}>
            <span style={{ fontSize: '3.5rem', marginBottom: '8px' }}>{match.awayLogo}</span>
            <span style={{ fontSize: '1.4rem', fontWeight: 700 }}>{match.awayTeam}</span>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>AWAY</span>
          </div>
        </div>

        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          Referee: <strong>Sophia Martinez (FIFA)</strong> • Arena Attendance: <strong>{match.attendance.toLocaleString()}</strong>
        </div>
      </div>

      {/* Stats and Timeline Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        {/* Match Statistics */}
        <Card title="Live Performance Analytics" subtitle="AI telemetry data feeds">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', padding: '10px 0' }}>
            {/* Possession */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '0.85rem' }}>
                <span>{match.possession.home}% Possession</span>
                <span>{match.possession.away}% Possession</span>
              </div>
              <ProgressBar percentage={match.possession.home} color="linear-gradient(90deg, var(--primary), var(--secondary))" showLabel={false} />
            </div>

            {/* Shots */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '0.85rem' }}>
                <span>{match.shots.home} Shots</span>
                <span>{match.shots.away} Shots</span>
              </div>
              <ProgressBar percentage={(match.shots.home / (match.shots.home + match.shots.away)) * 100} showLabel={false} />
            </div>

            {/* Fouls */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '0.85rem' }}>
                <span>{match.fouls.home} Fouls</span>
                <span>{match.fouls.away} Fouls</span>
              </div>
              <ProgressBar percentage={(match.fouls.home / (match.fouls.home + match.fouls.away)) * 100} color="var(--warning)" showLabel={false} />
            </div>
          </div>
        </Card>

        {/* Live Timeline */}
        <Card title="Match Event Timeline" subtitle="Live feed updates">
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            maxHeight: '320px',
            overflowY: 'auto',
            paddingRight: '6px'
          }}>
            {match.timeline.map((event, idx) => (
              <div key={idx} style={{
                display: 'flex',
                gap: '12px',
                paddingBottom: '12px',
                borderBottom: '1px solid rgba(255, 255, 255, 0.04)'
              }}>
                <div style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(255, 255, 255, 0.03)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 'bold',
                  fontSize: '0.8rem',
                  color: 'var(--secondary)'
                }}>{event.minute}'</div>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{event.player}</span>
                    <Badge status={event.type === 'Goal' ? 'success' : event.type === 'Yellow Card' ? 'warning' : 'primary'}>
                      {event.type}
                    </Badge>
                  </div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{event.detail}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Squad Lineups Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        {/* Home Squad */}
        <Card title={`${match.homeTeam} Lineup`} subtitle="Starting Players & Ratings">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {match.lineups.home.map((player) => (
              <div key={player.number} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px', backgroundColor: 'rgba(255, 255, 255, 0.02)', borderRadius: '6px' }}>
                <span style={{ fontSize: '0.9rem' }}>
                  <strong style={{ color: 'var(--secondary)', marginRight: '10px' }}>#{player.number}</strong> {player.name}
                </span>
                <span style={{
                  color: player.rating > 7.5 ? 'var(--accent)' : 'var(--text-main)',
                  fontWeight: 600,
                  fontSize: '0.85rem'
                }}>
                  ⭐ {player.rating}
                </span>
              </div>
            ))}
          </div>
        </Card>

        {/* Away Squad */}
        <Card title={`${match.awayTeam} Lineup`} subtitle="Starting Players & Ratings">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {match.lineups.away.map((player) => (
              <div key={player.number} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px', backgroundColor: 'rgba(255, 255, 255, 0.02)', borderRadius: '6px' }}>
                <span style={{ fontSize: '0.9rem' }}>
                  <strong style={{ color: 'var(--secondary)', marginRight: '10px' }}>#{player.number}</strong> {player.name}
                </span>
                <span style={{
                  color: player.rating > 7.5 ? 'var(--accent)' : 'var(--text-main)',
                  fontWeight: 600,
                  fontSize: '0.85rem'
                }}>
                  ⭐ {player.rating}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default LiveMatch;
