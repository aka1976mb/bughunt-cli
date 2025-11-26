const express = require('express');
const path = require('path');
const chalk = require('chalk');
const fs = require('fs');

function dashboard(options) {
  const { port } = options;
  const app = express();

  // Set the view engine to ejs
  app.set('view engine', 'ejs');
  app.set('views', path.join(__dirname, '../../public')); // Path to your ejs files

  // Serve static files from the 'public' directory
  app.use(express.static(path.join(__dirname, '../../public')));

  app.get('/', (req, res) => {
    let scanResults = [];
    let analysisSummaries = [];

    // Load dummy data
    try {
      const scanResultsPath = path.join(__dirname, '../../public/scan-results.json');
      if (fs.existsSync(scanResultsPath)) {
        scanResults = JSON.parse(fs.readFileSync(scanResultsPath, 'utf8'));
      }
    } catch (error) {
      console.error(chalk.red(`Error loading scan results: ${error.message}`));
    }

    try {
      const analysisSummariesPath = path.join(__dirname, '../../public/analysis-summaries.json');
      if (fs.existsSync(analysisSummariesPath)) {
        analysisSummaries = JSON.parse(fs.readFileSync(analysisSummariesPath, 'utf8'));
      }
    } catch (error) {
      console.error(chalk.red(`Error loading analysis summaries: ${error.message}`));
    }
    
    res.render('index', { port: port, scanResults: scanResults, analysisSummaries: analysisSummaries });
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