import React, { useState } from 'react';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';
import Badge from '../components/UI/Badge';
import Modal from '../components/UI/Modal';
import { MapPin, Shield, Ambulance, Wine, Coffee, Compass, Phone } from 'lucide-react';
import '../styles/global.css';

const StadiumMap = () => {
  const [selectedFacility, setSelectedFacility] = useState(null);

  const facilities = [
    { id: "f-1", name: "VIP Parking Lot Alpha", category: "Parking", status: "90% Occupied", security: "Secure", details: "Reserved for premium passholders. Located next to South Entrance. Active valet service.", contacts: "Ext 401" },
    { id: "f-2", name: "Gate B General Parking", category: "Parking", status: "81% Occupied", security: "High Flow", details: "General admittance parking. Dynamic signage guiding vehicles to empty rows.", contacts: "Ext 402" },
    { id: "f-3", name: "East Concourse Food Court", category: "Food Court", status: "Peak Congestion", security: "Normal", details: "Features 12 vendor outlets. Peak queuing currently at Arena Burgers. 8 mins avg wait.", contacts: "Ext 510" },
    { id: "f-4", name: "West Concourse Pizza Hub", category: "Food Court", status: "Low Wait", security: "Normal", details: "Direct access to local vendors. Fast lane ordering active via SmartArena App.", contacts: "Ext 511" },
    { id: "f-5", name: "Medical Response Centre A", category: "Medical Center", status: "Ready", security: "Secure", details: "Equipped with life support systems and trauma specialists. Ground floor Sector 2.", contacts: "Ext 911" },
    { id: "f-6", name: "VIP Lounge Restrooms", category: "Restroom", status: "Optimal", security: "Clean Status OK", details: "Maintained every 20 minutes. Sanitization scores monitored by automated air quality sensors.", contacts: "Ext 105" },
    { id: "f-7", name: "Security Control Room Main", category: "Security Room", status: "Active Control", security: "Maximum Secure", details: "Nerve center of SmartArena AI. Manages all CCTV telemetry feeds and alert overrides.", contacts: "Ext 100" },
    { id: "f-8", name: "Emergency Exit North Sector", category: "Emergency Exit", status: "Clear Passage", security: "Monitored", details: "Tested automatic lock release systems. Maintained clear fire hazard corridors.", contacts: "N/A" }
  ];

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Smart Stadium Facility Directory</h2>
        <p style={{ color: 'var(--text-muted)' }}>Interactive directory maps showing locations, security clearances, and operational metrics.</p>
      </div>

      {/* Grid Layout of Facilities */}
      <div className="grid-cols-4">
        {facilities.map((fac) => (
          <div key={fac.id} onClick={() => setSelectedFacility(fac)} style={{ cursor: 'pointer' }}>
            <Card
              title={fac.name}
              subtitle={fac.category}
              extra={<Badge status={fac.status.includes('Peak') || fac.status.includes('90%') ? 'warning' : 'success'}>{fac.status}</Badge>}
              style={{ height: '100%' }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  <MapPin size={14} style={{ color: 'var(--secondary)' }} />
                  {fac.category} Zone
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  <Shield size={14} style={{ color: 'var(--accent)' }} />
                  {fac.security}
                </div>
                <div style={{ fontSize: '0.75rem', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '10px', color: 'var(--secondary)', fontWeight: 600 }}>
                  Click to inspect details
                </div>
              </div>
            </Card>
          </div>
        ))}
      </div>

      {/* Facility Details Modal */}
      <Modal isOpen={selectedFacility !== null} onClose={() => setSelectedFacility(null)} title={selectedFacility?.name || ''}>
        {selectedFacility && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>FACILITY CATEGORY</span>
              <Badge status="primary">{selectedFacility.category}</Badge>
            </div>

            <div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>OPERATIONAL STATUS</span>
              <p style={{ fontWeight: 600, color: 'var(--secondary)' }}>{selectedFacility.status}</p>
            </div>

            <div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>DESCRIPTION & USAGE</span>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>{selectedFacility.details}</p>
            </div>

            <div style={{ display: 'flex', gap: '12px', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '16px', alignItems: 'center' }}>
              <Phone size={16} style={{ color: 'var(--accent)' }} />
              <span style={{ fontSize: '0.85rem' }}>Direct Line: <strong>{selectedFacility.contacts}</strong></span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '10px' }}>
              <Button onClick={() => setSelectedFacility(null)} variant="primary">Done</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default StadiumMap;
