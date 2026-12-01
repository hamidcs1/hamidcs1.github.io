---
layout: project
title: "Attack + Detect Lab: Exploiting DVWA, Then Detecting It in Logs"
date: 2026-08-15
summary: "Manually exploited SQLi, stored XSS and a Hydra brute-force against DVWA, then wrote a Python log analyzer that flags the same attacks in Apache logs."
featured: true
nav_label: Projects
logo_c: attack-detect-lab1
category: Blue Team / SOC
tags: [DVWA, SQL Injection, XSS, Hydra, Python, Docker, WSL2, Log Analysis]
repo: https://github.com/hamidcs1/attack-detect-lab1
---

## Overview

An offensive-then-defensive lab built as practice for a SOC Analyst / Blue Team track. I attacked a deliberately vulnerable web app (DVWA) by hand, then built the detection layer that would catch the same attacks. The goal wasn't just "can I break it", it was "can I recognize when it's being broken".

**Full write-ups, payloads and screenshots:** [github.com/hamidcs1/attack-detect-lab1](https://github.com/hamidcs1/attack-detect-lab1)

## The attacks

- **SQL Injection (3 variants):** from a basic logic bypass up to UNION-based extraction of usernames and password hashes.
- **Stored XSS (3 variants):** a basic alert, a session-cookie-theft proof of concept, and a filter-evasion payload that doesn't use a `<script>` tag.
- **Brute-force with Hydra:** this one did not go cleanly. Hydra reported valid passwords that weren't valid. I caught the false positive, checked it manually with `curl`, and traced it to the wrong fail/success check string. I documented it as a finding instead of hiding it.

## The detection side

A Python script reads Apache access logs and flags SQLi, XSS and brute-force patterns automatically. It has a documented blind spot: stored XSS sent in a POST body never shows up in a standard access log, because access logs only record the request line. That's a property of the log source, not a bug.

Each attack folder pairs the offense (what I ran and why it worked) with the defense angle (what a SOC analyst would look for, and how to fix the vulnerability).

## Next steps

- Extend detection to application-level logs so POST-body attacks are visible.
- Add a second target such as OWASP Juice Shop, to test whether the detection generalizes.
- This lab's traffic later became the test data for my [offline Wazuh SIEM lab]({% link _projects/2026-08-22-offline-wazuh-siem-setup-lab1.md %}).
