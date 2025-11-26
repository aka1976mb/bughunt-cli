#!/usr/bin/env node

const { Command } = require('commander');
const program = new Command();

program
  .version('1.0.0')
  .description('A comprehensive command-line interface tool for bug hunting, penetration testing, error resolution, and DevOps monitoring.');

program.command('scan')
  .description('Perform security scanning')
  .requiredOption('-t, --target <host>', 'Target host to scan')
  .option('-p, --ports <range>', 'Port range to scan (e.g., 1-1024) or comma-separated list (e.g., 80,443)')
  .option('--tech', 'Perform technology detection')
  .action((options) => {
    require('../src/commands/scan')(options);
  });

program.command('monitor')
  .description('Monitor real-time activity')
  .option('-i, --interval <seconds>', 'Monitoring interval in seconds', '1')
  .option('-d, --duration <seconds>', 'Monitoring duration in seconds (0 for indefinite)', '0')
  .action((options) => {
    require('../src/commands/monitor')(options);
  });

program.command('analyze')
  .description('Analyze errors and vulnerabilities')
  .requiredOption('-f, --file <path>', 'Path to the log file to analyze')
  .option('-k, --keyword <word>', 'Keyword to search for in the log file')
  .option('-l, --level <level>', 'Log level to filter by (e.g., INFO, WARN, ERROR)')
  .option('--summary', 'Display a summary of log levels')
  .action((options) => {
    require('../src/commands/analyze')(options);
  });

program.command('report')
  .description('Generate reports')
  .requiredOption('-i, --input <file>', 'Path to the input file for report generation')
  .option('-o, --output <file>', 'Path to save the generated report (defaults to console)')
  .option('-f, --format <type>', 'Report format (e.g., text, json)', 'text')
  .action((options) => {
    require('../src/commands/report')(options);
  });

program.command('dashboard')
  .description('Start the web-based monitoring dashboard')
  .option('-p, --port <number>', 'Port for the dashboard web server', '3000')
  .action((options) => {
    require('../src/commands/dashboard')(options);
  });

program.parse(process.argv);