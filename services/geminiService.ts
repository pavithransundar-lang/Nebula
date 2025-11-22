import { GoogleGenAI } from "@google/genai";
import { Task } from "../types";

// Safely access process.env to prevent crashes in browser environments
const getApiKey = () => {
  try {
    return process.env.API_KEY || '';
  } catch (e) {
    return '';
  }
};

const apiKey = getApiKey();
const ai = new GoogleGenAI({ apiKey });

export const generateStudyHelp = async (
  prompt: string,
  tasks: Task[],
  history: { role: string; parts: { text: string }[] }[]
): Promise<string> => {
  if (!apiKey) {
    return "I'm missing my API key. Please check the configuration.";
  }

  // Construct a context-aware system instruction
  const today = new Date().toDateString();
  const taskContext = JSON.stringify(tasks.map(t => ({
    title: t.title,
    description: t.description,
    location: t.location,
    dueDate: t.dueDate,
    priority: t.priority,
    category: t.category,
    completed: t.completed,
    helpNeeded: t.helpNeeded,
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
    - If a task has a 'location' (e.g., Google Classroom, Textbook), remind them where to find it if they ask.
    - If a task is marked as 'helpNeeded' (Ask Teacher), encourage them to write down specific questions for their teacher.
    - If they ask for help with a specific topic (e.g., "Explain photosynthesis"), provide a clear, concise explanation suitable for a student.
    - If they seem stressed, offer encouragement and break tasks down into smaller steps.
    - Keep answers concise but helpful.
    - Do NOT do the homework for them (e.g., don't write a full essay), but provide outlines, explanations, and guidance.
  `;

  try {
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
    return "I'm having trouble connecting to the stars right now. Please try again later.";
  }
};