const chalk = require('chalk');

function analyzeLogLevels(logContent) {
  const lines = logContent.split('\n');
  const levelCounts = {
    INFO: 0,
    WARN: 0,
    ERROR: 0,
    DEBUG: 0,
  };

  lines.forEach(line => {
    if (line.startsWith('INFO')) levelCounts.INFO++;
    else if (line.startsWith('WARN')) levelCounts.WARN++;
    else if (line.startsWith('ERROR')) levelCounts.ERROR++;
    else if (line.startsWith('DEBUG')) levelCounts.DEBUG++;
  });

  return levelCounts;
}

function displayLogLevelSummary(levelCounts) {
    console.log(chalk.bold.blue('\n--- Log Level Summary ---'));
    console.log(chalk.green(`INFO: ${levelCounts.INFO}`));
    console.log(chalk.yellow(`WARN: ${levelCounts.WARN}`));
    console.log(chalk.red(`ERROR: ${levelCounts.ERROR}`));
    console.log(chalk.gray(`DEBUG: ${levelCounts.DEBUG}`));
    console.log(chalk.bold.blue('-------------------------\n'));
}

module.exports = { analyzeLogLevels, displayLogLevelSummary };
