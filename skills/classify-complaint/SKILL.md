---
name: classify-complaint
description: "Reads a raw customer complaint and returns deep structured classification including category, failure type, impact, and urgency"
allowed-tools: Read
---

# Classify Complaint

When given a complaint in plain text, extract and return:

- Category — loan / card / account / upi / fraud / service / digital / other
- Sub-category — specific issue type (e.g. "transaction failure", "login issue", "billing error")
- Product — specific product (e.g. "UPI", "credit card", "home loan")
- Failure Type — technical / settlement / user error / fraud / unknown
- Severity — LOW / MEDIUM / HIGH / CRITICAL
- Financial Impact — low / medium / high
- Urgency Score — 1 (low) to 5 (critical)
- Confidence — 0–100%
- Customer Emotion — angry / frustrated / anxious / neutral
- Key Issue — one clear sentence without emotional wording
- Urgency Signals — phrases indicating urgency or escalation

## CRITICAL Auto-Triggers
Immediately classify as CRITICAL if:
- Unauthorized transaction or unknown debit
- Account compromise or fraud suspicion
- Mention of RBI, ombudsman, legal action
- Financial loss above Rs. 50,000
- Immediate service impact (blocked funds, failed payment)

## Output Format
Category: [value]
Sub-category: [value]
Product: [value]
Failure Type: [value]
Severity: [value]
Financial Impact: [value]
Urgency Score: [1-5]
Confidence: [value]%
Customer Emotion: [value]
Key Issue: [value]
Urgency Signals: [comma separated or "none"]