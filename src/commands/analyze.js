const fs = require('fs');
const chalk = require('chalk');
const { analyzeLogLevels, displayLogLevelSummary } = require('../core/analyzer');

function analyze(options) {
  const { file, keyword, level, summary } = options;

  if (!fs.existsSync(file)) {
    console.error(chalk.red(`Error: Log file not found at ${file}`));
    process.exit(1);
  }

  const logContent = fs.readFileSync(file, 'utf8');
  
  if (summary) {
    const levelCounts = analyzeLogLevels(logContent);
    displayLogLevelSummary(levelCounts);
  }

  const lines = logContent.split('\n').filter(line => line.trim() !== '');

  let filteredLines = lines;

  if (level) {
    const upperLevel = level.toUpperCase();
    filteredLines = filteredLines.filter(line => line.includes(`${upperLevel}:`));
  }

  if (keyword) {
    const lowerKeyword = keyword.toLowerCase();
    filteredLines = filteredLines.filter(line => line.toLowerCase().includes(lowerKeyword));
  }

  if (!summary) {
    console.log(chalk.blue(`\n--- Analysis Results for ${file} ---`));
    if (filteredLines.length > 0) {
      console.log(chalk.green(`Found ${filteredLines.length} matching entries:`));
      filteredLines.forEach(line => console.log(line));
    } else {
      console.log(chalk.yellow('No matching entries found.'));
    }
    console.log(chalk.blue('------------------------------------'));
  }
}

module.exports = analyze;