const chalk = require('chalk');

function generateJsonReport(inputContent) {
  try {
    const lines = inputContent.split('\n').filter(line => line.trim() !== '');
    const reportData = {
      generatedOn: new Date().toISOString(),
      sourceFileContent: inputContent,
      lines: lines.map((line, index) => ({
        lineNumber: index + 1,
        content: line
      }))
    };
    return JSON.stringify(reportData, null, 2);
  } catch (error) {
    console.error(chalk.red(`Error generating JSON report: ${error.message}`));
    return JSON.stringify({ error: error.message }, null, 2);
  }
}

module.exports = { generateJsonReport };