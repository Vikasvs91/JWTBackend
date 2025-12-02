// src/utils/logger.js

/**
 * Log info messages
 * @param  {...any} args
 */
export const logInfo = (...args) => {
  console.log('[INFO]', ...args);
};

/**
 * Log warning messages
 * @param  {...any} args
 */
export const logWarn = (...args) => {
  console.warn('[WARN]', ...args);
};

/**
 * Log error messages
 * @param  {...any} args
 */
export const logError = (...args) => {
  console.error('[ERROR]', ...args);
};
