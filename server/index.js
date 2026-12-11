
import express from "express";
import dotenv from "dotenv";
import { searchKnowledge } from "./search.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Parse incoming JSON
app.use(express.json({ limit: "2mb" }));

// CORS: Allow the local React/Vite frontend to communicate
// with the Express backend, regardless of its localhost port.
app.use((req, res, next) => {
  const origin = req.headers.origin;

  if (origin && /^http:\/\/localhost:\d+$/.test(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
  }

  res.setHeader(
    "Access-Control-Allow-Methods",
    "GET, POST, OPTIONS"
  );

  res.setHeader(
    "Access-Control-Allow-Headers",
    "Content-Type"
  );

  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }

  next();
});

// --------------------------------------------------
// MENTOR PERSONALITIES
// --------------------------------------------------

const mentors = {
  gojo: {
    name: "Satoru Gojo",
    opening: "Alright, let's make this ridiculously easy.",
    introduction: "First, let's understand the big picture.",
    explanationLabel: "THE BREAKDOWN",
    exampleLabel: "SEE IT IN ACTION",
    closing: "See? Not so complicated. You've got this.",
    unknown:
      "Hmm, that topic isn't in my knowledge library yet. Even the strongest needs the right information. Try another topic while the academy expands its library."
  },

  yuji: {
    name: "Yuji Itadori",
    opening: "Hey! Let's figure this out together.",
    introduction: "No rush. We'll understand it one step at a time.",
    explanationLabel: "LET'S UNDERSTAND",
    exampleLabel: "LET'S TRY AN EXAMPLE",
    closing: "Nice! Take your time reviewing this. You're making progress.",
    unknown:
      "I don't have enough information about that topic yet. But that's okay! Let's try something else from the current study library."
  },

  megumi: {
    name: "Megumi Fushiguro",
    opening: "Let's break this down logically.",
    introduction: "Start with the fundamental concept.",
    explanationLabel: "ANALYSIS",
    exampleLabel: "APPLICATION",
    closing: "Review the definitions and examples carefully. Understanding the logic is what matters.",
    unknown:
      "The knowledge library doesn't contain enough relevant information to answer accurately. Try a more specific question about an available topic."
  },

  nobara: {
    name: "Nobara Kugisaki",
    opening: "Okay, let's get straight to the point.",
    introduction: "Here's what you actually need to understand.",
    explanationLabel: "THE IMPORTANT PART",
    exampleLabel: "PUT IT INTO PRACTICE",
    closing: "Remember the key points. Understanding them is better than blindly memorising them.",
    unknown:
      "I don't have reliable information on that topic in my current library. I'm not going to make things up. Try another topic."
  },

  nanami: {
    name: "Kento Nanami",
    opening: "Let's approach this systematically.",
    introduction: "We will cover the concept, its explanation and its application.",
    explanationLabel: "CONCEPT AND EXPLANATION",
    exampleLabel: "ILLUSTRATIVE EXAMPLES",
    closing: "That concludes the explanation. Revise the definitions and examples before moving on.",
    unknown:
      "The current knowledge library does not contain sufficient information on this topic. Please select a topic within the available academic coverage."
  }
};

// --------------------------------------------------
// MENTOR RESPONSE BUILDER
// --------------------------------------------------

function buildMentorResponse(mentor, results) {
  const sections = results.map((entry, index) => {
    const explanation = (
      typeof entry.explanation === "string"
        ? entry.explanation.trim()
        : "No explanation is currently available."
    );

    const examples = Array.isArray(entry.examples)
      ? entry.examples
      : [];

    const exampleText = examples.length > 0
      ? examples.map((example, i) =>
          `${i + 1}. ${example}`
        ).join("\n")
      : "No examples have been added to this topic yet.";

    return [
      `TOPIC ${index + 1}: ${entry.topic}`,
      `SUBJECT: ${entry.subject}`,
      "",
      mentor.introduction,
      "",
      `${mentor.explanationLabel}:`,
      explanation,
      "",
      `${mentor.exampleLabel}:`,
      exampleText
    ].join("\n");
  });

  return [
    mentor.opening,
    "",
    ...sections,
    "",
    mentor.closing
  ].join("\n");
}

// --------------------------------------------------
// HEALTH CHECK
// --------------------------------------------------

app.get("/api/health", (req, res) => {
  res.json({
    status: "online",
    academy: "Jujutsu Academy",
    engine: "Knowledge Engine",
    message: "Backend is running!"
  });
});

// --------------------------------------------------
// CHAT ENDPOINT
// --------------------------------------------------

app.post("/api/chat", (req, res) => {
  try {
    const { message, mentor, subject } = req.body;

    // Validate message
    if (
      typeof message !== "string" ||
      !message.trim()
    ) {
      return res.status(400).json({
        error: "Please provide a message."
      });
    }

    if (message.length > 5000) {
      return res.status(400).json({
        error: "Message is too long."
      });
    }

    // Select mentor
    const selectedMentor =
      mentors[mentor] || mentors.gojo;

    // Select subject
    const selectedSubject =
      typeof subject === "string" && subject.trim()
        ? subject.trim()
        : "";

    // Search the knowledge library
    const results = searchKnowledge(
      message,
      selectedSubject
    );

    // Handle questions outside the current library
    if (!results || results.length === 0) {
      return res.json({
        success: true,
        mentor: selectedMentor.name,
        subject: selectedSubject,
        results: 0,
        reply: [
          selectedMentor.opening,
          "",
          selectedMentor.unknown
        ].join("\n")
      });
    }

    // Build a mentor-specific response
    const reply = buildMentorResponse(
      selectedMentor,
      results
    );

    return res.json({
      success: true,
      mentor: selectedMentor.name,
      subject: selectedSubject || results[0].subject,
      results: results.length,
      reply
    });

  } catch (error) {
    console.error("Chat error:", error);

    return res.status(500).json({
      error: "Something went wrong in the Knowledge Engine."
    });
  }
});

// --------------------------------------------------
// START SERVER
// --------------------------------------------------

app.listen(PORT, () => {
  console.log(
    `Jujutsu Academy Knowledge Engine running at http://localhost:${PORT}`
  );
});
