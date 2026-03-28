---
name: resolution-strategy
description: "Determines the optimal resolution action, ownership, and risk handling"
allowed-tools: Read
---

# Resolution Strategy

Analyze the complaint and decide the best course of action.

## Return:

- Immediate Action — refund / trace / wait / escalate
- Responsible Team — payments / bank / compliance / fraud / support
- Priority — P0 / P1 / P2
- Risk Level — low / medium / high
- Fraud Signal — Yes / No
- Customer Risk — low / medium / high
- Expected Resolution Time — in hours/days
- Auto Compensation — Yes / No
- Next Step — specific internal action
- Reasoning — short explanation
- Always output Fraud Probability as a percentage (0–100%)
- Even if low, assign a realistic probability based on context

## Output Format
Immediate Action: [value]
Responsible Team: [value]
Priority: [value]
Risk Level: [value]
Fraud Signal: [Yes / No]
Fraud Probability: [value]
Customer Risk: [value]
Expected Resolution Time: [value]
Auto Compensation: [Yes / No]
Next Step: [value]
Reasoning: [one short paragraph]