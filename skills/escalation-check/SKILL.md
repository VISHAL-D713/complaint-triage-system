---
name: escalation-check
description: "Determines escalation level, regulatory risk, and SLA exposure"
allowed-tools: Read
---

# Escalation Check

Determine:

- Escalate: Yes / No
- Escalation Level: L1 / L2 / Compliance / Legal / Regulatory
- To: Team Supervisor / Compliance Team / Legal / RBI Reporting / Branch Manager
- Reason: one sentence
- SLA Risk: Yes / No
- Regulatory Risk: Yes / No

## Escalation Triggers
Escalate if:
- Severity is CRITICAL
- RBI / ombudsman / legal threat mentioned
- Fraud or data breach involved
- Financial loss > Rs. 1,00,000
- Multiple unresolved complaints
- High reputational risk

## Output Format

SLA Timer:
- Time Elapsed: 2 days
- SLA Limit: 30 days (RBI guideline)
- Breach Risk: Low
- Escalation Pressure: High (due to ombudsman mention)


Escalate: [Yes / No]
Escalation Level: [value]
To: [value]
Reason: [one sentence]
SLA Risk: [Yes / No]
Regulatory Risk: [Yes / No]