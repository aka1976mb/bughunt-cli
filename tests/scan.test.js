const { expect } = require('chai');
const { exec } = require('child_process');

describe('Scan Command', () => {
  it('should run port scan without errors with a valid target', (done) => {
    exec('node bin/bughunt.js scan -t localhost -p 80', (error, stdout, stderr) => {
      expect(error).to.be.null;
      expect(stderr).to.be.empty;
      done();
    });
  }).timeout(5000);

  it('should perform technology detection when --tech flag is present', (done) => {
    exec('node bin/bughunt.js scan -t https://www.google.com --tech', (error, stdout, stderr) => {
      expect(error).to.be.null;
      expect(stderr).to.be.empty;
      expect(stdout).to.include('--- Technology Detection ---');
      done();
    });
  }).timeout(5000);
});