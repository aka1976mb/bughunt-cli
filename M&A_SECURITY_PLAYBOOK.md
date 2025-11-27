# M&A Security Playbook: A Rapid Response Guide

This document outlines a rapid response framework for handling IT integration during a Merger & Acquisition (M&A). The guiding principle is to assume the acquired network is hostile until proven otherwise.

## 1. M&A Security Playbook: Top 5 Actions in the First 48 Hours

1.  **Isolate & Inventory:**
    *   **Action:** Place the acquired network behind a firewall with strict ingress/egress filtering rules, logging everything. Block all traffic by default and only allow what is absolutely necessary for business continuity.
    *   **Why:** This creates a digital quarantine zone, preventing potential threats from spreading into the core network.

2.  **Enforce Universal Credential Reset:**
    *   **Action:** Force a password reset for ALL user accounts from the acquired company. Immediately disable all privileged accounts (administrators, service accounts, MSP accounts) until each one is manually reviewed, documented, and has its password rotated.
    *   **Why:** Attackers leverage legacy and unknown admin accounts. This single act invalidates that entire attack vector.

3.  **Deploy Standard Endpoint Security (EDR):**
    *   **Action:** Immediately deploy your company's standard Endpoint Detection and Response (EDR) solution to every server and workstation in the new environment.
    *   **Why:** Inconsistent or disabled endpoint protection is a common weakness. This provides immediate visibility and a consistent defense layer.

4.  **Scan the External Footprint:**
    *   **Action:** Run an aggressive, continuous external vulnerability scan on all public-facing IP addresses belonging to the acquired company.
    *   **Why:** This identifies the "front doors" attackers might use, like unpatched VPNs.

5.  **Centralize Logging:**
    *   **Action:** Immediately configure all critical devices (VPNs, domain controllers, firewalls) in the acquired network to forward logs to your central SIEM (Security Information and Event Management) system.
    *   **Why:** Centralized logging is essential for tracing an attack and detecting suspicious activity across both networks.

## 2. Proactive Threat Hunting & Detection

Actively look for signs of trouble before they become a full-blown incident.

*   **Hunt for Dormant Privileged Accounts:** Find high-privilege accounts where the password hasn't been changed in over 90 days.
*   **Hunt for Default Configurations:** Use network scanners to find devices with default credentials.
*   **Hunt for Predictable Naming Abuse:** Create alerts for when an acquired company's user account logs into a high-value server (e.g., `DC01`, `FS-PROD`) for the first time.
*   **Hunt for Lateral Movement Tools:** Monitor for the execution of tools commonly used for lateral movement, such as `PsExec` or malicious use of PowerShell.

## 3. Rapid Hardening for an Inherited Device

Example using a VPN appliance:

1.  **Access Control:** Restrict the device's management interface to a handful of whitelisted security team IP addresses.
2.  **Patch & Update:** Apply all available vendor security patches immediately.
3.  **Configuration Overhaul:**
    *   Change all default passwords.
    *   Enforce strong, modern encryption ciphers.
    *   **Enforce Multi-Factor Authentication (MFA) for all users.**
4.  **Logging & Alerting:** Ensure logs are sent to the SIEM and that alerts are configured for suspicious activity.
5.  **Plan for Replacement:** If the device is end-of-life or doesn't support critical features like MFA, plan for its urgent replacement.

## 4. Incident Response Simulation: The First 60 Minutes

**Scenario:** Your EDR alerts on a machine from the acquired network communicating with a known ransomware C2 server.

*   **Minutes 0-10: CONTAINMENT**
    *   Isolate the endpoint from the network.
    *   Block the attacker's C2 IP address at the firewall.
    *   Notify key stakeholders (Legal, IT, Leadership).

*   **Minutes 10-30: TRIAGE**
    *   Disable the user account associated with the device.
    *   Analyze logs to determine the scope of the potential breach.

*   **Minutes 30-60: INVESTIGATION**
    *   Begin forensic analysis of the compromised machine.
    *   Initiate a network-wide threat hunt for similar indicators.
    *   Provide a factual, initial update to leadership.
