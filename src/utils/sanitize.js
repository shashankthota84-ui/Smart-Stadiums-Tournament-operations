/**
 * Escapes HTML special characters to prevent XSS injection.
 * @param {string} str - Raw input string
 * @returns {string} Safe escaped string
 */
export const escapeHTML = (str) => {
  if (typeof str !== 'string') return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;');
};

/**
 * Validates text input length and basic formatting.
 * @param {string} str - Input text
 * @param {number} maxLen - Maximum allowed character length
 * @returns {boolean} True if valid
 */
export const validateText = (str, maxLen = 200) => {
  if (!str || typeof str !== 'string') return false;
  const trimmed = str.trim();
  return trimmed.length > 0 && trimmed.length <= maxLen;
};
