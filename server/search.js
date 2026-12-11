
// Jujutsu Academy - Improved Knowledge Search Engine

import { knowledge } from "./knowledge.js";

// Words that don't help identify a specific topic
const stopWords = new Set([
  "explain",
  "what",
  "is",
  "are",
  "the",
  "a",
  "an",
  "of",
  "in",
  "on",
  "about",
  "tell",
  "me",
  "please",
  "how",
  "does",
  "do",
  "can",
  "you",
  "describe",
  "teach"
]);

// Normalize text
function normalize(text = "") {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// Get meaningful search words
function getWords(text) {
  return normalize(text)
    .split(" ")
    .filter(word =>
      word.length > 1 && !stopWords.has(word)
    );
}

// Search the knowledge library
export function searchKnowledge(query, subject = "") {
  const normalizedQuery = normalize(query);
  const queryWords = getWords(query);
  const normalizedSubject = normalize(subject);

  if (queryWords.length === 0) {
    return [];
  }

  const results = knowledge.map(entry => {
    let score = 0;

    const topic = normalize(entry.topic);
    const chapter = normalize(entry.chapter);
    const entrySubject = normalize(entry.subject);

    const keywords = entry.keywords.map(normalize);

    // Exact topic match gets the strongest score
    if (
      normalizedQuery.includes(topic) &&
      topic.length > 0
    ) {
      score += 30;
    }

    // Exact chapter match
    if (
      chapter &&
      normalizedQuery.includes(chapter)
    ) {
      score += 20;
    }

    // Subject relevance
    if (
      normalizedSubject &&
      entrySubject === normalizedSubject
    ) {
      score += 8;
    }

    // Match meaningful query words
    for (const word of queryWords) {
      if (topic.split(" ").includes(word)) {
        score += 10;
      }

      if (chapter.split(" ").includes(word)) {
        score += 5;
      }

      // Keyword matching
      for (const keyword of keywords) {
        const keywordWords = keyword.split(" ");

        if (keyword === word) {
          score += 8;
        } else if (keywordWords.includes(word)) {
          score += 5;
        }
      }
    }

    return {
      entry,
      score
    };
  });

  // Keep only genuinely relevant matches
  const relevantResults = results
    .filter(result => result.score >= 10)
    .sort((a, b) => b.score - a.score);

  // Return only the strongest match when
  // the user asks about a specific topic.
  if (relevantResults.length === 0) {
    return [];
  }

  const bestScore = relevantResults[0].score;

  const selectedResults = relevantResults.filter(
    result => result.score >= bestScore * 0.6
  );

  return selectedResults
    .slice(0, 3)
    .map(result => result.entry);
}
