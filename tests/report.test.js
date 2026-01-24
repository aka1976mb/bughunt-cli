const { expect } = require('chai');
const { exec } = require('child_process');
const fs = require('fs');

describe('Report Command', () => {
  const outputReportFile = 'test_report.txt';

  afterEach(() => {
    // Clean up the generated report file
    if (fs.existsSync(outputReportFile)) {
      fs.unlinkSync(outputReportFile);
    }
  });

  it('should generate a text report and save it to a file', (done) => {
    exec(`node bin/bughunt.js report -i tests/analysis_results.txt -o ${outputReportFile}`, (error, stdout, stderr) => {
      expect(error).to.be.null;
      expect(stderr).to.be.empty;
      expect(stdout).to.include(`Report successfully generated and saved to ${outputReportFile}`);
      
      // Verify the report file was created and has content
      expect(fs.existsSync(outputReportFile)).to.be.true;
      const reportContent = fs.readFileSync(outputReportFile, 'utf8');
      expect(reportContent).to.include('--- BUXHUNT CLI Report ---');
      expect(reportContent).to.include('Generated on:');
      expect(reportContent).to.include('--- Input Content ---');
      expect(reportContent).to.include('This is a dummy analysis result.');

      done();
    });
  });
});