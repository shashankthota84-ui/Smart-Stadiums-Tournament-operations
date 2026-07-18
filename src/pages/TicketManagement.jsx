import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';
import Badge from '../components/UI/Badge';
import Modal from '../components/UI/Modal';
import Table from '../components/UI/Table';
import { Ticket, QrCode, AlertTriangle, ShieldCheck } from 'lucide-react';
import '../styles/global.css';

const TicketManagement = () => {
  const { tickets, setTickets } = useApp();
  const [selectedTicket, setSelectedTicket] = useState(null);

  // Fraud statistics
  const fraudCount = tickets.filter(t => t.fraudRisk.includes('Blocked')).length;
  const safeCount = tickets.filter(t => t.fraudRisk === 'Safe').length;

  const handleBlockTicket = (ticketId) => {
    setTickets(prev => prev.map(t => {
      if (t.id === ticketId) {
        return { ...t, status: 'Blocked', fraudRisk: 'Blocked - Admin Override' };
      }
      return t;
    }));
    if (selectedTicket?.id === ticketId) {
      setSelectedTicket(prev => ({ ...prev, status: 'Blocked', fraudRisk: 'Blocked - Admin Override' }));
    }
  };

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Ticketing & Fraud Detection</h2>
        <p style={{ color: 'var(--text-muted)' }}>Validate smart passes, check entry rates, and block duplicate QR tickets.</p>
      </div>

      {/* Security Ticket stats */}
      <div className="grid-cols-3">
        <Card title="Safe Scanned Passes" subtitle="Verified entries at gates">
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px' }}>
            <span style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--accent)' }}>{safeCount}</span>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Secure Passes</span>
          </div>
        </Card>

        <Card title="Fraud Alerts Detected" subtitle="Duplicate or forged signatures blocked">
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px' }}>
            <span style={{ fontSize: '2.5rem', fontWeight: 800, color: fraudCount > 0 ? 'var(--danger)' : 'var(--accent)' }}>{fraudCount}</span>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Threats Contained</span>
          </div>
        </Card>

        <Card title="Ticketing Speed" subtitle="Scan transactions per min">
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px' }}>
            <span style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--secondary)' }}>142/min</span>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Avg Latency: 0.12s</span>
          </div>
        </Card>
      </div>

      {/* Ticket Registry Table */}
      <Card title="SmartArena Ticket Log" subtitle="Telemetries of scanned and queued passes">
        <Table headers={['Ticket ID', 'Seat Block', 'Type', 'Buyer Name', 'Fraud Status', 'Actions']}>
          {tickets.map((t) => (
            <tr key={t.id} style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.04)' }}>
              <td style={{ padding: '14px 16px', fontWeight: 600 }}>{t.id}</td>
              <td style={{ padding: '14px 16px' }}>{t.seat}</td>
              <td style={{ padding: '14px 16px' }}>
                <Badge status={t.type === 'VIP' ? 'warning' : 'primary'}>{t.type}</Badge>
              </td>
              <td style={{ padding: '14px 16px', color: 'var(--text-muted)' }}>{t.buyer}</td>
              <td style={{ padding: '14px 16px' }}>
                <Badge status={t.status === 'Blocked' ? 'danger' : t.status === 'Scanned' ? 'success' : 'primary'}>
                  {t.fraudRisk}
                </Badge>
              </td>
              <td style={{ padding: '14px 16px' }}>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <Button onClick={() => setSelectedTicket(t)} variant="outline" style={{ padding: '6px 12px', fontSize: '0.75rem' }}>
                    <QrCode size={14} /> Preview Pass
                  </Button>
                  {t.status !== 'Blocked' && (
                    <Button onClick={() => handleBlockTicket(t.id)} variant="outline" style={{ padding: '6px 12px', fontSize: '0.75rem', color: 'var(--danger)', borderColor: 'rgba(239,68,68,0.2)' }}>
                      Block
                    </Button>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </Table>
      </Card>

      {/* QR Ticket Preview Modal */}
      <Modal isOpen={selectedTicket !== null} onClose={() => setSelectedTicket(null)} title="Smart QR Verification Code">
        {selectedTicket && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', padding: '10px 0' }}>
            <div style={{
              backgroundColor: 'white',
              padding: '16px',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 20px rgba(0,0,0,0.2)'
            }}>
              {/* Simulated QR Code via CSS blocks */}
              <div style={{ width: '160px', height: '160px', border: '8px solid black', position: 'relative', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '4px' }}>
                <div style={{ backgroundColor: 'black' }} />
                <div style={{ backgroundColor: 'white' }} />
                <div style={{ backgroundColor: 'black' }} />
                <div style={{ backgroundColor: 'black' }} />
                <div style={{ backgroundColor: 'white' }} />
                <div style={{ backgroundColor: 'black' }} />
                <div style={{ backgroundColor: 'white' }} />
                <div style={{ backgroundColor: 'black' }} />
                <div style={{ backgroundColor: 'black' }} />
                <div style={{ backgroundColor: 'white' }} />
                <div style={{ backgroundColor: 'black' }} />
                <div style={{ backgroundColor: 'white' }} />
                <div style={{ backgroundColor: 'black' }} />
                <div style={{ backgroundColor: 'black' }} />
                <div style={{ backgroundColor: 'white' }} />
                <div style={{ backgroundColor: 'black' }} />
              </div>
            </div>

            <div style={{ textAlign: 'center' }}>
              <h4 style={{ fontSize: '1rem', fontWeight: 600 }}>{selectedTicket.buyer}</h4>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Seat Section: {selectedTicket.seat} • {selectedTicket.type}</p>
            </div>

            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              backgroundColor: selectedTicket.status === 'Blocked' ? 'rgba(239,68,68,0.1)' : 'rgba(34,197,94,0.1)',
              padding: '10px 16px',
              borderRadius: '8px',
              width: '100%',
              justifyContent: 'center'
            }}>
              {selectedTicket.status === 'Blocked' ? (
                <>
                  <AlertTriangle size={18} style={{ color: 'var(--danger)' }} />
                  <span style={{ fontSize: '0.85rem', color: 'var(--danger)', fontWeight: 600 }}>Blocked - Fraud Suspicion</span>
                </>
              ) : (
                <>
                  <ShieldCheck size={18} style={{ color: 'var(--accent)' }} />
                  <span style={{ fontSize: '0.85rem', color: 'var(--accent)', fontWeight: 600 }}>Valid Secured Pass</span>
                </>
              )}
            </div>

            <div style={{ display: 'flex', gap: '12px', width: '100%', justifyContent: 'flex-end', marginTop: '10px' }}>
              {selectedTicket.status !== 'Blocked' && (
                <Button onClick={() => handleBlockTicket(selectedTicket.id)} variant="outline" style={{ color: 'var(--danger)', borderColor: 'rgba(239,68,68,0.2)' }}>
                  Revoke Ticket
                </Button>
              )}
              <Button onClick={() => setSelectedTicket(null)} variant="primary">Close</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default TicketManagement;
