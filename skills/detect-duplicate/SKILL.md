---
name: detect-duplicate
description: "Identifies if a complaint matches existing issues or patterns for bulk handling"
allowed-tools: Read
---

# Detect Duplicate

Determine whether the complaint matches an existing complaint or known issue pattern.

## What Counts as Duplicate
- Same root cause, even if described differently
- Same product/system failure affecting multiple users
- Same transaction failure scenario

## What Does NOT Count
- Same category but different root cause
- Similar tone but unrelated issue

## Output Format
Duplicate Detected: [Yes / No]
Confidence: [0–100]%
Pattern Match Type: [exact / similar / none]
Matched Complaint ID: [ID or "none"]
Recommendation: [Link and bulk resolve / Handle separately / Needs human review]
Reason: [one clear sentenc