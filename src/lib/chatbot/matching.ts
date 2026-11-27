import {
  CHATBOT_KNOWLEDGE_BASE,
  UNKNOWN_FALLBACK_MESSAGE,
} from "@/data/chatbot-knowledge";
import type { ChatbotKnowledgeEntry } from "@/types/portfolio";

export interface MatchResult {
  entry: ChatbotKnowledgeEntry | null;
  score: number;
}

/**
 * Normalizes visitor queries for reliable keyword and phrase matching.
 */
export function normalizeQuery(input: string): string {
  return input
    .toLowerCase()
    .replace(/next\.js/g, "nextjs")
    .replace(/ui\/ux/g, "ui ux")
    .replace(/&/g, " and ")
    .replace(/[-_/]/g, " ")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function containsWholeTerm(normalizedText: string, term: string): boolean {
  const normalizedTerm = normalizeQuery(term);
  if (!normalizedTerm) {
    return false;
  }

  const pattern = new RegExp(`(?:^|\\s)${escapeRegExp(normalizedTerm)}(?:$|\\s)`);
  return pattern.test(normalizedText);
}

function scoreEntry(
  normalizedQuery: string,
  entry: ChatbotKnowledgeEntry,
): number {
  let score = 0;

  for (const phrase of entry.exactPhrases) {
    if (containsWholeTerm(normalizedQuery, phrase)) {
      score += 12;
    }
  }

  for (const keyword of entry.keywords) {
    if (containsWholeTerm(normalizedQuery, keyword.term)) {
      score += keyword.weight;
    }
  }

  return score;
}

/**
 * Matches a normalized visitor query against the local portfolio knowledge base,
 * prioritizing higher specificity matches over broad topics.
 */
export function matchKnowledgeEntry(rawInput: string): MatchResult {
  const normalized = normalizeQuery(rawInput);

  if (!normalized) {
    return { entry: null, score: 0 };
  }

  let bestEntry: ChatbotKnowledgeEntry | null = null;
  let bestEffectiveScore = 0;

  for (const entry of CHATBOT_KNOWLEDGE_BASE) {
    const rawScore = scoreEntry(normalized, entry);
    const minimumScore = entry.minimumScore ?? 5;

    if (rawScore < minimumScore) {
      continue;
    }

    const effectiveScore = rawScore + entry.priority * 2;

    if (
      !bestEntry ||
      effectiveScore > bestEffectiveScore ||
      (effectiveScore === bestEffectiveScore && entry.priority > bestEntry.priority)
    ) {
      bestEntry = entry;
      bestEffectiveScore = effectiveScore;
    }
  }

  if (!bestEntry) {
    return { entry: null, score: 0 };
  }

  return { entry: bestEntry, score: bestEffectiveScore };
}

export { UNKNOWN_FALLBACK_MESSAGE };
