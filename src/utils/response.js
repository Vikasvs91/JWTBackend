// src/utils/response.js

/**
 * Send success response
 * @param {object} res - Express response object
 * @param {any} data - Data to return
 * @param {string} message - Optional success message
 */
export const successResponse = (res, data, message = 'Success') => {
  return res.status(200).json({
    status: 'success',
    message,
    data,
  });
};

/**
 * Send error response
 * @param {object} res - Express response object
 * @param {string} message - Error message
 * @param {number} statusCode - HTTP status code
 */
export const errorResponse = (res, message = 'Error', statusCode = 500) => {
  return res.status(statusCode).json({
    status: 'error',
    message,
  });
};
