import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';

dotenv.config();

// ✅ Gemini setup
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash-lite" });

function loadFile(filePath) {
  return fs.readFileSync(filePath, 'utf-8');
}

function loadSkill(skillName) {
  return loadFile(path.join('skills', skillName, 'SKILL.md'));
}

// Load prompt components
const soul = loadFile('SOUL.md');
const rules = loadFile('RULES.md');
const classifySkill = loadSkill('classify-complaint');
const draftSkill = loadSkill('draft-response');
const escalationSkill = loadSkill('escalation-check');
const duplicateSkill = loadSkill('detect-duplicate');
const resolutionSkill = loadSkill('resolution-strategy');

// ✅ FIXED SYSTEM PROMPT
const systemPrompt = `
${soul}

${rules}

You have the following skills:

--- SKILL: classify-complaint ---
${classifySkill}

--- SKILL: detect-duplicate ---
${duplicateSkill}

--- SKILL: escalation-check ---
${escalationSkill}

--- SKILL: resolution-strategy ---
${resolutionSkill}

--- SKILL: draft-response ---
${draftSkill}

TASK:
When given a customer complaint, execute ALL skills in sequence and return structured output.

STRICT OUTPUT FORMAT:
- Do not skip sections
- Do not merge sections
- Follow headings exactly
- No extra commentary outside sections

USE EXACT HEADINGS:

# Classification
# Duplicate Detection
# Escalation Check
# Resolution Strategy
# Draft Response

IMPORTANT:
- Do NOT output SOUL, RULES, or SKILL definitions
- Do NOT repeat instructions or metadata
- Only output final structured results
`;

// Input
const complaint = `I transferred Rs. 18,000 via UPI two days ago.
The amount was debited from my account but the merchant never received it.
The merchant is threatening to cancel my order and I need this resolved today.
I will contact RBI ombudsman if this is not fixed immediately.`;

// Logs
console.log("=== COMPLAINT TRIAGE AGENT ===");
console.log("\n--- INPUT COMPLAINT ---");
console.log(complaint);
console.log("\n--- AGENT RESPONSE ---\n");

// ✅ Final Prompt
const fullPrompt = `
${systemPrompt}

--- USER COMPLAINT ---
${complaint}
`;

const result = await model.generateContent(fullPrompt);
const response = await result.response;
const text = response.text();

console.log(text);