import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';
import Badge from '../components/UI/Badge';
import Modal from '../components/UI/Modal';
import Table from '../components/UI/Table';
import { Trophy, Calendar, Users, MapPin, Plus } from 'lucide-react';
import '../styles/global.css';

const Tournaments = () => {
  const { tournaments, fixtures, addFixture } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [newFixture, setNewFixture] = useState({
    homeTeam: '',
    awayTeam: '',
    venue: 'SmartArena Main Dome',
    date: '',
    time: '',
    round: 'Group Stage'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newFixture.homeTeam || !newFixture.awayTeam || !newFixture.date || !newFixture.time) {
      alert("Please fill in all fields.");
      return;
    }
    addFixture({
      ...newFixture,
      tournamentId: 't1',
      status: 'Scheduled'
    });
    setIsOpen(false);
    // Reset form
    setNewFixture({
      homeTeam: '',
      awayTeam: '',
      venue: 'SmartArena Main Dome',
      date: '',
      time: '',
      round: 'Group Stage'
    });
  };

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Title */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Tournament & Fixtures Hub</h2>
          <p style={{ color: 'var(--text-muted)' }}>Configure championship fixtures, schedules, and active participating teams.</p>
        </div>
        <Button onClick={() => setIsOpen(true)} variant="primary" icon={Plus}>
          Add Fixture
        </Button>
      </div>

      {/* Tournaments List Grid */}
      <div className="grid-cols-2">
        {tournaments.map((t) => (
          <Card key={t.id} title={t.name} subtitle={`${t.sport} Championship`} extra={
            <Badge status={t.status === 'Ongoing' ? 'success' : 'primary'}>{t.status}</Badge>
          }>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', margin: '12px 0 20px' }}>
              <div>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Start Date:</span>
                <p style={{ fontWeight: 600, fontSize: '0.95rem' }}>{t.startDate}</p>
              </div>
              <div>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>End Date:</span>
                <p style={{ fontWeight: 600, fontSize: '0.95rem' }}>{t.endDate}</p>
              </div>
              <div>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Teams Enrolled:</span>
                <p style={{ fontWeight: 600, fontSize: '0.95rem' }}>{t.teamsCount} Teams</p>
              </div>
              <div>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Matches Completed:</span>
                <p style={{ fontWeight: 600, fontSize: '0.95rem' }}>{t.matchesPlayed} / {t.matchesScheduled}</p>
              </div>
            </div>
            <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.05)', paddingTop: '16px' }}>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Trophy size={14} style={{ color: 'var(--warning)' }} />
                SmartArena AI optimized schedule structure active
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Fixtures Table */}
      <Card title="Championship Fixtures & Timelines" subtitle="Scheduled and active game timings">
        <Table headers={['Teams', 'Venue', 'Date & Time', 'Round', 'Status']}>
          {fixtures.map((fixture) => (
            <tr key={fixture.id} style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.04)' }}>
              <td style={{ padding: '14px 16px', fontWeight: 600 }}>
                {fixture.homeTeam} <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>vs</span> {fixture.awayTeam}
              </td>
              <td style={{ padding: '14px 16px', color: 'var(--text-muted)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <MapPin size={14} /> {fixture.venue}
                </div>
              </td>
              <td style={{ padding: '14px 16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Calendar size={14} style={{ color: 'var(--secondary)' }} />
                  {fixture.date} • {fixture.time}
                </div>
              </td>
              <td style={{ padding: '14px 16px', color: 'var(--text-muted)' }}>{fixture.round}</td>
              <td style={{ padding: '14px 16px' }}>
                <Badge status={fixture.status === 'Live' ? 'danger' : 'primary'}>{fixture.status}</Badge>
              </td>
            </tr>
          ))}
        </Table>
      </Card>

      {/* New Fixture Modal */}
      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="Create New Fixture">
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '6px', color: 'var(--text-muted)' }}>Home Team Name</label>
            <input
              type="text"
              required
              placeholder="e.g. Titan FC"
              value={newFixture.homeTeam}
              onChange={e => setNewFixture(prev => ({ ...prev, homeTeam: e.target.value }))}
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
            <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '6px', color: 'var(--text-muted)' }}>Away Team Name</label>
            <input
              type="text"
              required
              placeholder="e.g. Apex United"
              value={newFixture.awayTeam}
              onChange={e => setNewFixture(prev => ({ ...prev, awayTeam: e.target.value }))}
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

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '6px', color: 'var(--text-muted)' }}>Date</label>
              <input
                type="date"
                required
                value={newFixture.date}
                onChange={e => setNewFixture(prev => ({ ...prev, date: e.target.value }))}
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
              <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '6px', color: 'var(--text-muted)' }}>Time</label>
              <input
                type="time"
                required
                value={newFixture.time}
                onChange={e => setNewFixture(prev => ({ ...prev, time: e.target.value }))}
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
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '6px', color: 'var(--text-muted)' }}>Venue</label>
            <select
              value={newFixture.venue}
              onChange={e => setNewFixture(prev => ({ ...prev, venue: e.target.value }))}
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
              <option value="SmartArena Main Dome">SmartArena Main Dome</option>
              <option value="SmartArena Grand Court">SmartArena Grand Court</option>
              <option value="North Outdoor Field">North Outdoor Field</option>
            </select>
          </div>

          <div style={{ display: 'flex', gap: '12px', marginTop: '10px', justifyContent: 'flex-end' }}>
            <Button onClick={() => setIsOpen(false)} variant="outline">Cancel</Button>
            <Button type="submit" variant="primary">Schedule Fixture</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Tournaments;
