import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config({ override: true });

const DEFAULT_MODEL = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";

const getAIClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured in backend/.env");
  }

  return new GoogleGenAI({ apiKey });
};

const generateText = async (prompt) => {
  const ai = getAIClient();
  const response = await ai.models.generateContent({
    model: DEFAULT_MODEL,
    contents: prompt,
  });
  return response.text;
};

/**
 * Generate flashcards from text
 */
export const generateFlashcards = async (text, count = 10) => {
  const prompt = `Generate exactly ${count} educational flashcards from the following text.
Format each flashcard as:
Q: [Clear, specific question]
A: [Concise, accurate answer]
D: [Difficulty level: easy, medium, or hard]

Separate each flashcard with "___"

Text:
${text.substring(0, 15000)}`;

  try {
    const generatedText = await generateText(prompt);
    const flashcards = [];
    const cards = generatedText.split("___").filter((c) => c.trim());

    for (const card of cards) {
      const lines = card.trim().split("\n");
      let question = "";
      let answer = "";
      let difficulty = "medium";

      for (const line of lines) {
        const trimmed = line.trim();
        if (trimmed.startsWith("Q:")) {
          question = trimmed.substring(2).trim();
        } else if (trimmed.startsWith("A:")) {
          answer = trimmed.substring(2).trim();
        } else if (trimmed.startsWith("D:")) {
          const diff = trimmed.substring(2).trim().toLowerCase();
          if (["easy", "medium", "hard"].includes(diff)) {
            difficulty = diff;
          }
        }
      }

      if (question && answer) {
        flashcards.push({ question, answer, difficulty });
      }
    }
    return flashcards.slice(0, count);
  } catch (err) {
    console.error("Gemini API error (generateFlashcards):", err);
    throw new Error("Failed to generate flashcards");
  }
};

/**
 * Generate quiz questions from text
 */
export const generateQuiz = async (text, numQuestions = 5) => {
  const prompt = `Generate exactly ${numQuestions} multiple choice questions from the following text.

Format each question as:
Q: [Question]
01: [Option 1]
02: [Option 2]
03: [Option 3]
04: [Option 4]
C: [Correct option - exact text of the winning option]
E: [Brief Explanation]
D: [Difficulty: easy, medium, or hard]

Separate questions with "___"

Text:
${text.substring(0, 15000)}`;

  try {
    const generatedText = await generateText(prompt);
    const questions = [];
    const questionBlocks = generatedText.split("___").filter((q) => q.trim());

    for (const block of questionBlocks) {
      const lines = block.trim().split("\n");
      let question = "";
      const options = [];
      let correctAnswer = "";
      let explanation = "";
      let difficulty = "medium";

      for (const line of lines) {
        const trimmed = line.trim();
        if (trimmed.startsWith("Q:")) {
          question = trimmed.substring(2).trim();
        } else if (/^0\d:/.test(trimmed)) {
          options.push(trimmed.substring(3).trim());
        } else if (trimmed.startsWith("C:")) {
          let rawAnswer = trimmed.substring(2).trim();
          if (/^0\d:/.test(rawAnswer)) {
            rawAnswer = rawAnswer.substring(3).trim();
          } else if (/^\d+$/.test(rawAnswer)) {
            const index = parseInt(rawAnswer, 10) - 1;
            rawAnswer = options[index] || "";
          }
          correctAnswer = rawAnswer.trim();
        } else if (trimmed.startsWith("E:")) {
          explanation = trimmed.substring(2).trim();
        } else if (trimmed.startsWith("D:")) {
          const diff = trimmed.substring(2).trim().toLowerCase();
          if (["easy", "medium", "hard"].includes(diff)) {
            difficulty = diff;
          }
        }
      }

      if (question && options.length === 4 && correctAnswer) {
        questions.push({
          question,
          options,
          correctAnswer,
          explanation,
          difficulty,
        });
      }
    }
    return questions.slice(0, numQuestions);
  } catch (err) {
    console.error("Gemini API error (generateQuiz):", err);
    throw new Error("Failed to generate quiz questions");
  }
};

/**
 * Generate document summary
 */
export const generateSummary = async (text) => {
  const prompt = `Provide a concise summary of the following text, highlighting the key concepts, main ideas, and important points. Keep the summary clear and structured.

Text:
${text.substring(0, 20000)}`;

  try {
    return await generateText(prompt);
  } catch (err) {
    console.error("Gemini API error (generateSummary):", err);
    throw new Error("Failed to generate summary");
  }
};

/**
 * Chat with document context
 */
export const chatWithContext = async (question, chunks) => {
  const context = chunks
    .map((c, i) => `[Chunk ${i + 1}]\n${c.content}`)
    .join("\n\n");

  const prompt = `Based on the following context from a document, analyze the context and answer the user's question. If the answer is not present in the context, clearly say so.

Context:
${context}

Question: ${question}`;

  try {
    return await generateText(prompt);
  } catch (err) {
    console.error("Gemini API error (chatWithContext):", err);
    throw new Error("Failed to generate chat response");
  }
};

/**
 * Explain a specific concept from document
 */
export const explainConcept = async (concept, context) => {
  const prompt = `Explain the concept of ${concept} based on the following context. Provide a clear, educational explanation that's easy to understand. Include examples if relevant.

Context:
${context.substring(0, 10000)}`;

  try {
    return await generateText(prompt);
  } catch (err) {
    console.error("Gemini API error (explainConcept):", err);
    throw new Error("Failed to explain concept");
  }
};

/**
 * Generate personalized placement study guidance using SmartLearn AI
 */
export const generateStudyPlan = async (topic, readinessContext = "") => {
  const prompt = `You are SmartLearn AI Academic & Placement Mentor. Create a concise, actionable study plan for "${topic}".
${readinessContext ? `Student Context: ${readinessContext}` : ""}
Keep it practical with key subtopics, recommended practice strategy, and common interview pitfalls.`;

  try {
    return await generateText(prompt);
  } catch (err) {
    console.error("Gemini API error (generateStudyPlan):", err);
    throw new Error("Failed to generate AI study plan");
  }
};
