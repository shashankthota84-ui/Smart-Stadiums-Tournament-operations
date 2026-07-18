import { describe, it, expect } from 'vitest';
import { escapeHTML, validateText } from '../utils/sanitize';

describe('Sanitization & Security Utilities', () => {
  it('should escape HTML characters to prevent XSS injection', () => {
    const maliciousInput = '<script>alert("XSS")</script>';
    const safeOutput = escapeHTML(maliciousInput);
    
    expect(safeOutput).not.toContain('<script>');
    expect(safeOutput).toContain('&lt;script&gt;');
  });

  it('should validate string lengths correctly within bounds', () => {
    const shortText = 'Valid short input';
    const longText = 'a'.repeat(201); // Exceeds default maxLen of 200

    expect(validateText(shortText)).toBe(true);
    expect(validateText(longText)).toBe(false);
    expect(validateText('')).toBe(false);
  });
});
