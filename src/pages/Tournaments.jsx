import React, { useState, useCallback, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';
import Badge from '../components/UI/Badge';
import Modal from '../components/UI/Modal';
import Table from '../components/UI/Table';
import { mockReferees } from '../data/mockTournaments';
import { Trophy, Calendar, MapPin, Plus, UserCheck, Shield } from 'lucide-react';
import { escapeHTML, validateText } from '../utils/sanitize';
import '../styles/global.css';

const Tournaments = () => {
  const { tournaments, fixtures, addFixture } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [homeTeam, setHomeTeam] = useState('');
  const [awayTeam, setAwayTeam] = useState('');
  const [venue, setVenue] = useState('SmartArena Main Dome');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [round, setRound] = useState('Group Stage');
  const [formFeedback, setFormFeedback] = useState('');

  const timelineSteps = useMemo(() => [
    { title: "Group Stage", status: "Ongoing", date: "July 10 - July 20" },
    { title: "Quarter-Finals", status: "Upcoming", date: "July 22 - July 24" },
    { title: "Semi-Finals", status: "Upcoming", date: "July 26 - July 27" },
    { title: "Championship Finals", status: "Upcoming", date: "July 30" }
  ], []);

  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    if (!validateText(homeTeam, 50) || !validateText(awayTeam, 50) || !date || !time) {
      setFormFeedback('Invalid team names or schedule details. Please check lengths.');
      return;
    }
    
    addFixture({
      homeTeam: escapeHTML(homeTeam),
      awayTeam: escapeHTML(awayTeam),
      venue,
      date,
      time,
      round,
      tournamentId: 't1',
      status: 'Scheduled'
    });

    setIsOpen(false);
    setHomeTeam('');
    setAwayTeam('');
    setDate('');
    setTime('');
    setFormFeedback('');
  }, [homeTeam, awayTeam, venue, date, time, round, addFixture]);

  return (
    <main className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Title */}
      <section style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Tournament & Fixtures Hub</h2>
          <p style={{ color: 'var(--text-muted)' }}>Configure championship fixtures, schedules, and active participating teams.</p>
        </div>
        <Button onClick={() => setIsOpen(true)} variant="primary" icon={Plus} ariaLabel="Add New Fixture">
          Add Fixture
        </Button>
      </section>

      {/* Tournaments List Grid */}
      <section className="grid-cols-2" aria-label="Active Tournaments">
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
                <Trophy size={14} style={{ color: 'var(--warning)' }} aria-hidden="true" />
                SmartArena AI optimized schedule structure active
              </div>
            </div>
          </Card>
        ))}
      </section>

      {/* Fixtures Table */}
      <section aria-label="Fixture Timelines">
        <Card title="Championship Fixtures & Timelines" subtitle="Scheduled and active game timings">
          <Table headers={['Teams', 'Venue', 'Date & Time', 'Round', 'Status']}>
            {fixtures.map((fixture) => (
              <tr key={fixture.id} style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.04)' }}>
                <td style={{ padding: '14px 16px', fontWeight: 600 }}>
                  {fixture.homeTeam} <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>vs</span> {fixture.awayTeam}
                </td>
                <td style={{ padding: '14px 16px', color: 'var(--text-muted)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <MapPin size={14} aria-hidden="true" /> {fixture.venue}
                  </div>
                </td>
                <td style={{ padding: '14px 16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Calendar size={14} style={{ color: 'var(--secondary)' }} aria-hidden="true" />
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
      </section>

      {/* Referees & Tournament Timeline Grid */}
      <section className="grid-cols-2" aria-label="Referees and Roadmap">
        {/* Referees */}
        <Card title="Officiating Referee Panel" subtitle="Registered officials and experience">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {mockReferees.map((ref) => (
              <div key={ref.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', backgroundColor: 'rgba(255, 255, 255, 0.02)', borderRadius: '8px' }}>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <UserCheck size={14} style={{ color: 'var(--secondary)' }} /> {ref.name}
                  </div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Panel एक्सपीरियंस: {ref.experience}</span>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <Badge status="success">{ref.nationality}</Badge>
                  <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '4px' }}>{ref.matches} Matches</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Timeline Roadmap */}
        <Card title="Championship Timeline Roadmap" subtitle="Tournament progression flowchart">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', position: 'relative' }}>
            {timelineSteps.map((step, idx) => (
              <div key={idx} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                <div style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  backgroundColor: step.status === 'Ongoing' ? 'var(--primary)' : 'rgba(255, 255, 255, 0.05)',
                  border: step.status === 'Ongoing' ? '2px solid #fff' : '1px solid var(--border-color)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 'bold',
                  fontSize: '0.75rem',
                  color: '#fff',
                  flexShrink: 0
                }}>{idx + 1}</div>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{step.title}</span>
                    <Badge status={step.status === 'Ongoing' ? 'success' : 'primary'}>{step.status}</Badge>
                  </div>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{step.date}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </section>

      {/* New Fixture Modal */}
      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="Create New Fixture">
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label htmlFor="home-name" style={{ display: 'block', fontSize: '0.85rem', marginBottom: '6px', color: 'var(--text-muted)' }}>Home Team Name</label>
            <input
              id="home-name"
              type="text"
              required
              aria-required="true"
              placeholder="e.g. Titan FC"
              value={homeTeam}
              onChange={e => setHomeTeam(e.target.value)}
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
            <label htmlFor="away-name" style={{ display: 'block', fontSize: '0.85rem', marginBottom: '6px', color: 'var(--text-muted)' }}>Away Team Name</label>
            <input
              id="away-name"
              type="text"
              required
              aria-required="true"
              placeholder="e.g. Apex United"
              value={awayTeam}
              onChange={e => setAwayTeam(e.target.value)}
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
              <label htmlFor="fixture-date" style={{ display: 'block', fontSize: '0.85rem', marginBottom: '6px', color: 'var(--text-muted)' }}>Date</label>
              <input
                id="fixture-date"
                type="date"
                required
                aria-required="true"
                value={date}
                onChange={e => setDate(e.target.value)}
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
              <label htmlFor="fixture-time" style={{ display: 'block', fontSize: '0.85rem', marginBottom: '6px', color: 'var(--text-muted)' }}>Time</label>
              <input
                id="fixture-time"
                type="time"
                required
                aria-required="true"
                value={time}
                onChange={e => setTime(e.target.value)}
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
            <label htmlFor="fixture-venue" style={{ display: 'block', fontSize: '0.85rem', marginBottom: '6px', color: 'var(--text-muted)' }}>Venue</label>
            <select
              id="fixture-venue"
              value={venue}
              onChange={e => setVenue(e.target.value)}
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

          {formFeedback && (
            <p role="status" style={{ fontSize: '0.85rem', color: 'var(--danger)', textAlign: 'center' }}>{formFeedback}</p>
          )}

          <div style={{ display: 'flex', gap: '12px', marginTop: '10px', justifyContent: 'flex-end' }}>
            <Button onClick={() => setIsOpen(false)} variant="outline">Cancel</Button>
            <Button type="submit" variant="primary">Schedule Fixture</Button>
          </div>
        </form>
      </Modal>
    </main>
  );
};

export default Tournaments;
