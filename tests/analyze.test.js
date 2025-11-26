const { expect } = require('chai');
const { exec } = require('child_process');

describe('Analyze Command', () => {
  it('should filter by log level', (done) => {
    exec('node bin/bughunt.js analyze -f test.log -l ERROR', (error, stdout, stderr) => {
      expect(error).to.be.null;
      expect(stderr).to.be.empty;
      expect(stdout).to.include('Found 3 matching entries:');
      expect(stdout).to.include('ERROR: Database connection failed.');
      expect(stdout).to.not.include('INFO:');
      done();
    });
  });

  it('should filter by keyword', (done) => {
    exec('node bin/bughunt.js analyze -f test.log -k user', (error, stdout, stderr) => {
      expect(error).to.be.null;
      expect(stderr).to.be.empty;
      expect(stdout).to.include('Found 2 matching entries:');
      expect(stdout).to.include('INFO: User logged in.');
      expect(stdout).to.not.include('ERROR:');
      done();
    });
  });

  it('should filter by both level and keyword', (done) => {
    exec('node bin/bughunt.js analyze -f test.log -l WARN -k disk', (error, stdout, stderr) => {
      expect(error).to.be.null;
      expect(stderr).to.be.empty;
      expect(stdout).to.include('Found 1 matching entries:');
      expect(stdout).to.include('WARN: Disk space low.');
      done();
    });
  });

  it('should display a log level summary when --summary flag is present', (done) => {
    exec('node bin/bughunt.js analyze -f test.log --summary', (error, stdout, stderr) => {
      expect(error).to.be.null;
      expect(stderr).to.be.empty;
      expect(stdout).to.include('--- Log Level Summary ---');
      expect(stdout).to.include('INFO: 3');
      expect(stdout).to.include('WARN: 2');
      expect(stdout).to.include('ERROR: 3');
      expect(stdout).to.include('DEBUG: 1');
      done();
    });
  });
});