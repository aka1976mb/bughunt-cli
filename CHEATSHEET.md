# Bughunt CLI Quick Reference Cheat Sheet

This cheat sheet provides a quick overview of the `bughunt-cli` commands and their features for efficient bug hunting, analysis, and monitoring.

## Installation

```bash
# Clone the repository
git clone https://github.com/aka1976mb/bughunt-cli.git
cd bughunt-cli

# Install dependencies
npm install

# Install globally for CLI access
npm install -g .
```

## Global Usage

All commands are run using `bughunt-cli <command> [options]`.

---

## Commands

### 1. `bughunt-cli analyze`

Analyze log files for patterns, keywords, and log levels.

-   **Purpose**: Debugging, error identification, security auditing.
-   **Options**:
    -   `--file <path>`: **(Required)** Path to the log file to analyze.
    -   `--keyword <string>`: Filter logs by a specific keyword (case-insensitive).
    -   `--level <string>`: Filter logs by log level (e.g., `INFO`, `WARN`, `ERROR`, `DEBUG`).
    -   `--summary`: Display a summary count of log levels (INFO, WARN, ERROR, DEBUG).
-   **Examples**:
    ```bash
    bughunt-cli analyze --file /var/log/syslog --level ERROR
    bughunt-cli analyze --file app.log --keyword "failed login" --summary
    ```

### 2. `bughunt-cli dashboard`

Start a web-based dashboard for real-time monitoring and visualization of scan results and analysis summaries.

-   **Purpose**: Visualize data, live monitoring, operational overview.
-   **Options**:
    -   `--port <number>`: Port to run the dashboard on (default: `3000`).
-   **Examples**:
    ```bash
    bughunt-cli dashboard --port 8080
    ```

### 3. `bughunt-cli monitor`

Initiate real-time monitoring of system activities or custom events.

-   **Purpose**: Live system health checks, event tracking, performance monitoring.
-   **Options**:
    -   `--interval <seconds>`: Interval between monitoring events in seconds.
    -   `--duration <seconds>`: Total duration for monitoring in seconds (set to `0` for indefinite monitoring until manually stopped).
-   **Examples**:
    ```bash
    bughunt-cli monitor --interval 5 --duration 60  # Monitor for 60 seconds, every 5 seconds
    bughunt-cli monitor --interval 10               # Monitor indefinitely every 10 seconds
    ```

### 4. `bughunt-cli report`

Generate detailed reports from input files in various formats.

-   **Purpose**: Documentation, compliance, sharing analysis results.
-   **Options**:
    -   `--input <path>`: **(Required)** Path to the input file (e.g., raw logs, analysis results).
    -   `--output <path>`: Path to save the generated report. If omitted, the report is printed to the console.
    -   `--format <string>`: **(Required)** Specify the output format (`text`, `json`).
-   **Examples**:
    ```bash
    bughunt-cli report --input analysis_results.txt --format text --output report.txt
    bughunt-cli report --input logs.json --format json
    ```

### 5. `bughunt-cli scan`

Perform security scans on target hosts or URLs, including port scanning and technology detection.

-   **Purpose**: Vulnerability assessment, penetration testing, security auditing.
-   **Options**:
    -   `--target <host/URL>`: **(Required)** Target host IP address or URL to scan.
    -   `--ports <ports>`: Comma-separated list or range of ports to scan (e.g., `"80,443,8080"`, `"1-1024"`).
    -   `--tech`: Detect underlying technologies of the target (requires `--target` to be a URL).
-   **Examples**:
    ```bash
    bughunt-cli scan --target example.com --ports "80,443"
    bughunt-cli scan --target 192.168.1.1 --ports "22-100"
    bughunt-cli scan --target https://example.com --tech
    ```