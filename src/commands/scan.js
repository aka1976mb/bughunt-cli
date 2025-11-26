const net = require('net');
const chalk = require('chalk');
const { detectTechnology } = require('../core/scanner');

const wellKnownPorts = {
  21: 'FTP',
  22: 'SSH',
  23: 'Telnet',
  25: 'SMTP',
  53: 'DNS',
  80: 'HTTP',
  110: 'POP3',
  135: 'Microsoft RPC',
  137: 'NetBIOS Name Service',
  139: 'NetBIOS Session Service',
  143: 'IMAP',
  443: 'HTTPS',
  445: 'Microsoft-DS',
  3306: 'MySQL',
  3389: 'RDP',
  5432: 'PostgreSQL',
  5900: 'VNC',
  8080: 'HTTP Proxy'
};

function parsePorts(ports) {
  if (ports.includes(',')) {
    return ports.split(',').map(Number);
  } else if (ports.includes('-')) {
    const [start, end] = ports.split('-').map(Number);
    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  } else {
    return [Number(ports)];
  }
}

async function scan(options) {
  const { target, ports, tech } = options;

  if (tech) {
    // Assume target is a URL for technology detection
    await detectTechnology(target);
  }

  if (ports) {
    const portList = parsePorts(ports);
    console.log(chalk.yellow(`\nScanning ${target} for specified ports...`));

    portList.forEach(port => {
      const socket = new net.Socket();
      socket.setTimeout(1000);

      socket.on('connect', () => {
        const service = wellKnownPorts[port] || 'Unknown';
        console.log(chalk.green(`Port ${port}: Open (${service})`));
        socket.destroy();
      });

      socket.on('timeout', () => {
        socket.destroy();
      });

      socket.on('error', (err) => {
        if (err.code === 'ECONNREFUSED') {
          // This is expected for closed ports, so we don't log it.
        } else if (err.code === 'EHOSTUNREACH') {
          console.error(chalk.red(`Error: Host ${target} is unreachable.`));
          process.exit(1);
        } else {
          // console.error(chalk.red(`Port ${port}: Error - ${err.message}`));
        }
        socket.destroy();
      });

      socket.connect(port, target);
    });
  }
  
  if (!ports && !tech) {
      console.log(chalk.red('You must specify ports to scan or use the --tech flag for technology detection.'));
  }
}

module.exports = scan;
