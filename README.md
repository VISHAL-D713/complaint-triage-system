# Complaint Triage Agent

> An AI agent that triages bank customer complaints instantly —
> built on the gitagent standard with full RBI compliance awareness.

## What It Does

Banks and NBFCs receive thousands of complaints daily across multiple
channels with no unified intelligence layer. Agents manually read,
classify, and respond — slow, inconsistent, and error-prone.

This agent reads any raw customer complaint and runs four skills
automatically in one shot:

| Skill | Output |
|---|---|
| Classify | Type, severity, sentiment, urgency signals, confidence score |
| Detect Duplicate | Semantic match against existing complaints |
| Escalation Check | Who to escalate to, SLA timer, regulatory risk |
| Draft Response | Professional, empathetic, under 120 words, agent-reviewed |

## Live Demo Output

**Input complaint:**
```
I transferred Rs. 18,000 via UPI two days ago.
The amount was debited from my account but the merchant never received it.
The merchant is threatening to cancel my order and I need this resolved today.
I will contact RBI ombudsman if this is not fixed immediately.
```

**Agent output:**
```
# Classification
Category: upi
Sub-category: transaction failure
Severity: CRITICAL
Confidence: 99%
Financial Impact: medium
Urgency Score: 5/5
Customer Emotion: anxious
Key Issue: Rs. 18,000 debited via UPI two days ago, not received
           by merchant, merchant threatening order cancellation.
Urgency Signals: "need this resolved today",
                 "contact RBI ombudsman if not fixed immediately"

# Duplicate Detection
Duplicate Detected: No
Confidence: 85%
Recommendation: Handle separately
Reason: Specific transaction with direct ombudsman threat —
        requires individual attention.

# Escalation Check
SLA Timer:
  Time Elapsed: 2 days
  SLA Limit: 30 days (RBI guideline)
  Breach Risk: Low
  Escalation Pressure: High (ombudsman mention)
Escalate: Yes
Escalation Level: Regulatory
To: RBI Reporting
Regulatory Risk: Yes

# Resolution Strategy
Immediate Action: trace
Responsible Team: payments
Priority: P0
Fraud Signal: No
Fraud Probability: 5%
Expected Resolution Time: 24 hours
Next Step: Initiate UPI transaction dispute and trace investigation
           with the payment gateway.

# Draft Response
We acknowledge your UPI transaction of Rs. 18,000 from two days ago,
which was debited from your account but not credited to the merchant.
We understand the urgency of this matter, especially with your order
at risk. Our payments team has initiated an immediate trace investigation
to locate your funds. You can expect an update within 24 hours.
Your reference for this issue is [REF-XXXXX].

*** This draft requires agent review before sending. ***
```

## Agent Architecture
```
complaint-triage-agent/
├── agent.yaml                 # Agent manifest (gitagent standard)
├── SOUL.md                    # Agent identity, values, expertise
├── RULES.md                   # Hard constraints and non-negotiables
├── skills/
│   ├── classify-complaint/    # Type, severity, sentiment, urgency
│   ├── detect-duplicate/      # Semantic duplicate matching
│   ├── escalation-check/      # Routing, SLA, regulatory flags
│   └── draft-response/        # Customer-facing response drafting
└── index.js                   # Runner — loads agent, runs skills
```

## Why This Agent

- **RBI-aware** — knows the 30-day resolution mandate, ombudsman
  triggers, and regulatory escalation paths
- **CRITICAL auto-detection** — fraud, unauthorized transactions,
  and ombudsman mentions are flagged immediately regardless of context
- **P0 prioritization** — resolution strategy includes priority level,
  responsible team, fraud probability, and expected resolution time
- **Draft quality** — responses are specific to the issue, never
  generic, always flagged for human review before sending
- **Duplicate intelligence** — links related complaints for bulk
  resolution, reducing redundant agent effort

## Setup
```bash
npm install
```

Create a `.env` file in the root:
```
OPENAI_API_KEY=your-key-here
```

Run:
```bash
node index.js
```

## Tech Stack

- **gitagent** standard — agent defined entirely as a git repo
- **OpenAI GPT-4o-mini** — fast, cost-efficient, high accuracy
- **Node.js** — runtime
- **dotenv** — environment config

## Judging Criteria Alignment

| Criteria | What we deliver |
|---|---|
| Agent Quality | Compelling SOUL.md, strict RULES.md, domain-specific expertise |
| Skill Design | 4 focused skills, each with clear input/output contracts |
| Working Demo | Runs in one command, real output shown above |
| Creativity | Banking domain, RBI compliance, P0 triage — not a generic agent |