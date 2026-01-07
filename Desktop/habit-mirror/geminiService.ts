
import { GoogleGenAI, Type } from "@google/genai";
import { Habit, DailyLog, Reflection } from './types';

export const getAIMotivation = async (habits: Habit[], logs: DailyLog[], reflections: Reflection[]) => {
  // Fix: Initializing GoogleGenAI following strict guidelines using process.env.API_KEY directly as a named parameter.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const recentLogs = logs.slice(-20);
  const recentReflections = reflections.slice(-5);
  
  const prompt = `
    Context:
    Habits: ${JSON.stringify(habits.map(h => h.name))}
    Recent Performance Data: ${JSON.stringify(recentLogs)}
    Recent User Thoughts: ${JSON.stringify(recentReflections.map(r => r.content))}
    
    Task:
    Act as a calm, empathetic productivity assistant. 
    Analyze the user's recent progress and provide:
    1. A gentle summary of their effort.
    2. A specific "Growth Tip" for one habit based on their logic (if they are consistent, suggest a small increase; if struggling, suggest a smaller start).
    3. A short, positive reinforcement quote or message.

    Keep it concise and supportive.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        thinkingConfig: { thinkingBudget: 0 }
      }
    });
    // Fix: Accessing .text property directly as it is a getter, not a method.
    return response.text || "Keep going! Small steps lead to big changes.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Keep going! Small steps lead to big changes.";
  }
};
