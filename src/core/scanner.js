const axios = require('axios');
const chalk = require('chalk');

async function detectTechnology(url) {
  try {
    const response = await axios.get(url);
    const headers = response.headers;
    let technologies = [];

    if (headers['server']) {
      technologies.push(`Server: ${headers['server']}`);
    }
    if (headers['x-powered-by']) {
      technologies.push(`X-Powered-By: ${headers['x-powered-by']}`);
    }
    if (headers['x-aspnet-version']) {
      technologies.push(`ASP.NET Version: ${headers['x-aspnet-version']}`);
    }
    // Add more technology detection logic here...

    if (technologies.length > 0) {
      console.log(chalk.bold.blue('\n--- Technology Detection ---'));
      technologies.forEach(tech => console.log(chalk.green(tech)));
      console.log(chalk.bold.blue('--------------------------\n'));
    } else {
      console.log(chalk.yellow('No specific technologies detected from headers.'));
    }
  } catch (error) {
    console.error(chalk.red(`Error detecting technology: ${error.message}`));
  }
}

module.exports = { detectTechnology };
