const fs = require('fs');
const chalk = require('chalk');
const { generateJsonReport } = require('../core/reporter');

function generateTextReport(inputContent) {
  let report = chalk.bold.underline('--- BUXHUNT CLI Report ---\n\n');
  report += 'Generated on: ' + new Date().toLocaleString() + '\n\n';
  report += '--- Input Content ---\n';
  report += inputContent;
  report += '\n--- End of Report ---\n';
  return report;
}

function report(options) {
  const { input, output, format } = options;

  if (!fs.existsSync(input)) {
    console.error(chalk.red(`Error: Input file not found at ${input}`));
    process.exit(1);
  }

  const inputContent = fs.readFileSync(input, 'utf8');
  let generatedReport;

  switch (format.toLowerCase()) {
    case 'text':
      generatedReport = generateTextReport(inputContent);
      break;
    case 'json':
      generatedReport = generateJsonReport(inputContent);
      break;
    default:
      console.error(chalk.red(`Error: Unsupported report format "${format}". Only "text" and "json" are supported.`));
      process.exit(1);
  }

  if (output) {
    fs.writeFileSync(output, generatedReport, 'utf8');
    console.log(chalk.green(`Report successfully generated and saved to ${output}`));
  } else {
    console.log(generatedReport);
  }
}

module.exports = report;
