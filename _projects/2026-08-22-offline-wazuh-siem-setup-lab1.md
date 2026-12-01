---
layout: project
title: "Offline Wazuh SIEM on VirtualBox, with Custom Detection Rules"
date: 2026-08-22
summary: "Built a single-node Wazuh 4.14.7 SIEM fully offline, fed it real attack traffic, and wrote custom rules that caught SQLi, XSS and brute-force."
featured: true
nav_label: Projects
logo_c: offline-wazuh-siem
category: Blue Team / SOC
tags: [Wazuh, SIEM, VirtualBox, Ubuntu Server, Filebeat, Detection Rules, Linux]
repo: https://github.com/hamidcs1/offline-wazuh-siem-setup-lab1
---

## Overview

A single-node Wazuh 4.14.7 deployment (indexer, manager, Filebeat and dashboard) on an Ubuntu Server 22.04 VM in VirtualBox, installed entirely offline over a weak connection. A WSL2 agent ships the DVWA logs from my [attack-detect-lab1]({% link _projects/2026-08-15-attack-detect-lab1.md %}) to the manager, where custom rules detect the same attacks my Python script does.

**Full step-by-step build, rules and screenshots:** [github.com/hamidcs1/offline-wazuh-siem-setup-lab1](https://github.com/hamidcs1/offline-wazuh-siem-setup-lab1)

## How it was built

The install packages were downloaded in advance on a machine with internet access and moved to the VM with `scp`. A shared-folder approach with Guest Additions turned out to be a dead end, so plain SCP it was. The VM sits on a bridged network with a static IP, and the agent runs inside WSL2 on my laptop.

## Problems hit and how I fixed them

| Problem | Root cause | Fix |
|---|---|---|
| VM had no network | Bridged networking driver was unbound on the host adapter | Enabled the VirtualBox NDIS6 driver in the adapter properties |
| Static IP reverted on reboot | `cloud-init` regenerated the netplan config | Purged `cloud-init`, wrote a clean netplan file |
| Disk full at 24 GB of 50 GB | Ubuntu's guided LVM setup only allocated half the disk | Freed a little space, then `lvextend` and `resize2fs` |
| Filebeat crash-looping | Memory pressure plus the disk-full incident | Raised VM RAM from 4 GB to 8 GB |
| Dashboard timed out | UFW only allowed port 22 | Opened 443, later 1514 and 1515 for agents |

## Custom detection rules

Three rules, all confirmed firing against real attack traffic:

| Rule | Detects | Method |
|---|---|---|
| 100001 | SQL injection | Payload pattern match on the request URL |
| 100002 | XSS | Payload pattern match (URL-based payloads only) |
| 100003 | Brute-force | 6+ login-page requests from one IP within 60 seconds |

Two bugs worth mentioning. A literal `<` inside an XML rule value broke the parser until I escaped it as `&lt;`. And my first brute-force rule chained off a PAM/SSH authentication rule that could never match web traffic. I found the correct parent by reading a real event's JSON and grepping Wazuh's own ruleset instead of guessing.

## Takeaway

Wazuh hit the same blind spot as my Python detector: stored XSS in a POST body never appears in an Apache access log. Two independently built detectors agreeing on that limitation is good evidence that it comes from the log source, not from either tool.
