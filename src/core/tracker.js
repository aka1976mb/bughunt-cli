const logger = require('../utils/logger');

function trackUserActivity(userId, action) {
  const timestamp = new Date().toISOString();
  logger.info(`[TRACKER] User ID: ${userId}, Action: ${action}, Timestamp: ${timestamp}`);
}

module.exports = { trackUserActivity };