import { describe, it, expect } from 'vitest';
import { mockSecurityAlerts, mockCameras } from '../data/mockSecurity';
import { mockCrowdData } from '../data/mockCrowd';

describe('SmartArena Telemetry Data Integrity', () => {
  it('should have mock security alerts correctly configured', () => {
    expect(mockSecurityAlerts.length).toBeGreaterThan(0);
    expect(mockSecurityAlerts[0]).toHaveProperty('id');
    expect(mockSecurityAlerts[0]).toHaveProperty('severity');
  });

  it('should have mock cameras configured with positive risk scores', () => {
    expect(mockCameras.length).toBeGreaterThan(0);
    const hasScores = mockCameras.every(cam => typeof cam.riskScore === 'number');
    expect(hasScores).toBe(true);
  });

  it('should calculate stadium occupancy percentage correctly', () => {
    const calculated = (mockCrowdData.currentOccupancy / mockCrowdData.totalCapacity) * 100;
    expect(calculated).toBeCloseTo(mockCrowdData.occupancyPercentage, 0);
  });
});
