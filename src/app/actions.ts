"use server";

import { analyzeUserInput } from "@/ai/flows/analyze-user-input";
import { mainChat } from "@/ai/flows/main-chat";
import type { Message } from "@/lib/types";

export async function sendMessage(
  history: Message[],
  newMessage: string
): Promise<string> {
  try {
    const analysis = await analyzeUserInput({ userInput: newMessage });

    if (!analysis.isRelevant) {
      return `That doesn't seem to be a relevant topic. ${analysis.reasoning}. Let's stick to a more productive conversation.`;
    }

    const chatHistory = history.map(({ role, content }) => ({ role, content }));

    // Filter out the initial system message if it exists
    const filteredChatHistory = chatHistory.filter(
      (msg) => msg.role !== "system"
    );

    const response = await mainChat({
      history: filteredChatHistory.map((m) => ({
        role: m.role as "user" | "assistant",
        content: m.content,
      })),
      newMessage,
    });

    return response.response;
  } catch (error) {
    console.error("Error in sendMessage action:", error);
    return "I'm sorry, but I encountered an error. Please try again later.";
  }
}
