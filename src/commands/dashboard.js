const express = require('express');
const path = require('path');
const chalk = require('chalk');

function dashboard(options) {
  const { port } = options;
  const app = express();

  // Set the view engine to ejs
  app.set('view engine', 'ejs');
  app.set('views', path.join(__dirname, '../../public')); // Path to your ejs files

  // Serve static files from the 'public' directory
  app.use(express.static(path.join(__dirname, '../../public')));

  app.get('/', (req, res) => {
    res.render('index', { port: port });
  });

  app.listen(port, () => {
    console.log(chalk.green(`Bughunt Dashboard is running on http://localhost:${port}`));
    console.log(chalk.blue('Press Ctrl+C to stop the dashboard.'));
  }).on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.error(chalk.red(`Error: Port ${port} is already in use.`));
    } else {
      console.error(chalk.red(`Error starting dashboard: ${err.message}`));
    }
    process.exit(1);
  });

  // Allow the process to be terminated by Ctrl+C gracefully
  process.on('SIGINT', () => {
    console.log(chalk.blue('\nDashboard stopped by user (Ctrl+C).'));
    process.exit(0);
  });
}

module.exports = dashboard;
