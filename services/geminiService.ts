import { GoogleGenAI } from "@google/genai";
import { Task } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateStudyHelp = async (
  prompt: string,
  tasks: Task[],
  history: { role: string; parts: { text: string }[] }[]
): Promise<string> => {
  if (!apiKey) {
    throw new Error("API Key is missing. Please set process.env.API_KEY.");
  }

  // Construct a context-aware system instruction
  const today = new Date().toDateString();
  const taskContext = JSON.stringify(tasks.map(t => ({
    title: t.title,
    description: t.description,
    dueDate: t.dueDate,
    priority: t.priority,
    category: t.category,
    completed: t.completed,
    notes: t.notes,
    subtasks: t.subtasks
  })));

  const systemInstruction = `
    You are 'Nebula', a friendly and intelligent study assistant and homework helper.
    Today's date is: ${today}.
    
    Here is the student's current homework list in JSON format:
    ${taskContext}

    Your goal is to help the student prioritize, understand, and plan their work.
    - If they ask "What do I have due?", look at the list and summarize based on due dates.
    - If they ask for help with a specific topic (e.g., "Explain photosynthesis"), provide a clear, concise explanation suitable for a student.
    - If they seem stressed, offer encouragement and break tasks down into smaller steps.
    - Keep answers concise but helpful.
    - Do NOT do the homework for them (e.g., don't write a full essay), but provide outlines, explanations, and guidance.
  `;

  try {
    const model = ai.models;
    
    // We use generateContent but we simulate a chat structure by passing the system instruction
    // Since we are building a simple turn-based chat in the UI, we will just use generateContent
    // with the system instruction config for simplicity in this stateless service wrapper.
    // For a true multi-turn history in the API, one would use ai.chats.create, but here we 
    // will append history to the prompt or just rely on the immediate context for this specific implementation pattern.
    
    // To make it conversational with history, we convert our UI history to content parts
    // excluding the system instruction which we pass in config.
    
    // Note: The @google/genai library's chat.sendMessage is stateful. 
    // We will create a fresh chat instance for this request to ensure context is updated with the *latest* tasks every time.
    
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: systemInstruction,
      },
      history: history.map(h => ({
        role: h.role,
        parts: h.parts,
      })),
    });

    const result = await chat.sendMessage({ message: prompt });
    return result.text || "I'm not sure how to answer that.";

  } catch (error: any) {
    console.error("Gemini API Error:", error);
    throw new Error(error.message || "Failed to connect to AI assistant.");
  }
};