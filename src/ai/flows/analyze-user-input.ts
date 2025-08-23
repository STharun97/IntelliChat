'use server';

/**
 * @fileOverview A user input analysis AI agent.
 *
 * - analyzeUserInput - A function that analyzes user input for relevance.
 * - AnalyzeUserInputInput - The input type for the analyzeUserInput function.
 * - AnalyzeUserInputOutput - The return type for the analyzeUserInput function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeUserInputInputSchema = z.object({
  userInput: z.string().describe('The user input to analyze.'),
});
export type AnalyzeUserInputInput = z.infer<typeof AnalyzeUserInputInputSchema>;

const AnalyzeUserInputOutputSchema = z.object({
  isRelevant: z
    .boolean()
    .describe(
      'Whether the user input is relevant to the current conversation context.'
    ),
  reasoning: z
    .string()
    .describe('The reasoning behind the relevance determination.'),
});
export type AnalyzeUserInputOutput = z.infer<typeof AnalyzeUserInputOutputSchema>;

export async function analyzeUserInput(input: AnalyzeUserInputInput): Promise<AnalyzeUserInputOutput> {
  return analyzeUserInputFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeUserInputPrompt',
  input: {schema: AnalyzeUserInputInputSchema},
  output: {schema: AnalyzeUserInputOutputSchema},
  prompt: `You are an AI assistant that analyzes user input for relevance to the current conversation.

Determine whether the input is relevant and provide a brief explanation for your decision.

User Input: {{{userInput}}}

Is Relevant:`, // The LLM will set the "isRelevant" field automatically based on the Zod schema.
});

const analyzeUserInputFlow = ai.defineFlow(
  {
    name: 'analyzeUserInputFlow',
    inputSchema: AnalyzeUserInputInputSchema,
    outputSchema: AnalyzeUserInputOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
