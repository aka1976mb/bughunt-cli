const { expect } = require('chai');
const { exec } = require('child_process');

describe('Monitor Command', () => {
  it('should run for a specified duration and show the correct number of events', (done) => {
    exec('node bin/bughunt.js monitor -i 1 -d 3', (error, stdout, stderr) => {
      expect(error).to.be.null;
      expect(stderr).to.be.empty;

      const outputLines = stdout.trim().split('\n');
      const monitoringEvents = outputLines.filter(line => line.includes('Monitoring event'));
      
      // The number of events can be tricky to assert due to timing, 
      // but we expect it to be close to the duration.
      // Let's check for at least 2 events for a 3-second duration.
      expect(monitoringEvents.length).to.be.at.least(2);
      expect(stdout).to.include('Monitoring duration reached. Stopping monitoring.');

      done();
    });
  }).timeout(5000);
});
