const chalk = require('chalk');
const { trackUserActivity } = require('../core/tracker');

function monitor(options) {
  let { interval, duration } = options;
  interval = parseInt(interval, 10) * 1000; // Convert to milliseconds
  duration = parseInt(duration, 10) * 1000; // Convert to milliseconds

  console.log(chalk.blue(`Starting real-time monitoring with interval: ${interval / 1000}s, duration: ${duration === 0 ? 'indefinite' : duration / 1000 + 's'}`));

  let count = 0;
  const startTime = Date.now();

  const monitorInterval = setInterval(() => {
    const currentTime = Date.now();
    const elapsedTime = currentTime - startTime;

    const eventMessage = `Monitoring event ${++count}`;
    console.log(chalk.cyan(`[${new Date().toLocaleTimeString()}] ${eventMessage}`));
    
    // Track the monitoring event
    trackUserActivity('system', `Monitor: ${eventMessage}`);

    if (duration !== 0 && elapsedTime >= duration) {
      console.log(chalk.blue('Monitoring duration reached. Stopping monitoring.'));
      clearInterval(monitorInterval);
      process.exit(0);
    }
  }, interval);

  // Allow the process to be terminated by Ctrl+C gracefully
  process.on('SIGINT', () => {
    console.log(chalk.blue('\nMonitoring stopped by user (Ctrl+C).'));
    clearInterval(monitorInterval);
    process.exit(0);
  });
}

module.exports = monitor;
