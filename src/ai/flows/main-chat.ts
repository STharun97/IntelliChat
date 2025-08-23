'use server';

import { ai } from '@/ai/genkit';
import { z } from 'zod';

const MessageSchema = z.object({
  role: z.enum(['user', 'assistant']),
  content: z.string(),
});

const MainChatInputSchema = z.object({
  history: z.array(MessageSchema).describe('The conversation history.'),
  newMessage: z.string().describe('The new user message.'),
});
export type MainChatInput = z.infer<typeof MainChatInputSchema>;

const MainChatOutputSchema = z.object({
  response: z.string().describe("The AI assistant's response."),
});
export type MainChatOutput = z.infer<typeof MainChatOutputSchema>;

export async function mainChat(input: MainChatInput): Promise<MainChatOutput> {
  return mainChatFlow(input);
}

const prompt = ai.definePrompt({
  name: 'mainChatPrompt',
  input: { schema: MainChatInputSchema },
  output: { schema: MainChatOutputSchema },
  prompt: `You are IntelliChat, a friendly and helpful AI assistant.
Your goal is to have a natural, engaging conversation.
Keep your responses concise and to the point unless asked for more detail.

Here is the conversation history:
{{#each history}}
- {{role}}: {{content}}
{{/each}}

User's new message:
- user: {{{newMessage}}}

Your response:`,
});


const mainChatFlow = ai.defineFlow(
  {
    name: 'mainChatFlow',
    inputSchema: MainChatInputSchema,
    outputSchema: MainChatOutputSchema,
  },
  async input => {
    const { output } = await prompt(input);
    return output!;
  }
);
