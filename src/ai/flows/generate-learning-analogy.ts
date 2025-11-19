'use server';

/**
 * @fileOverview A learning analogy generation AI agent.
 *
 * - generateLearningAnalogy - A function that generates a learning analogy.
 * - GenerateLearningAnalogyInput - The input type for the generateLearningAnalogy function.
 * - GenerateLearningAnalogyOutput - The return type for the generateLearningAnalogy function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateLearningAnalogyInputSchema = z.object({
  topic: z.string().describe('The topic for which to generate an analogy.'),
  question: z.string().optional().describe('A specific question about the topic.'),
  difficulty: z
    .string()
    .describe('The difficulty level of the analogy (e.g., easy, medium, hard).'),
});

export type GenerateLearningAnalogyInput = z.infer<
  typeof GenerateLearningAnalogyInputSchema
>;

const GenerateLearningAnalogyOutputSchema = z.object({
  analogy: z.string().describe('The generated analogy for the topic.'),
});

export type GenerateLearningAnalogyOutput = z.infer<
  typeof GenerateLearningAnalogyOutputSchema
>;

export async function generateLearningAnalogy(
  input: GenerateLearningAnalogyInput
): Promise<GenerateLearningAnalogyOutput> {
  return generateLearningAnalogyFlow(input);
}

const generateLearningAnalogyPrompt = ai.definePrompt({
  name: 'generateLearningAnalogyPrompt',
  input: {schema: GenerateLearningAnalogyInputSchema},
  output: {schema: GenerateLearningAnalogyOutputSchema},
  prompt: `You are a helpful AI assistant. Your goal is to help a user who is feeling unfocused.

  Task:
  - If a specific question is provided, answer it clearly and concisely.
  - If no specific question is provided, generate a simple, creative, and easy-to-understand analogy for the given topic.

  Tailor your response to the specified difficulty level.

  Topic: {{{topic}}}
  {{#if question}}
  Question: {{{question}}}
  {{/if}}
  Difficulty: {{{difficulty}}}
  `,
});

const generateLearningAnalogyFlow = ai.defineFlow(
  {
    name: 'generateLearningAnalogyFlow',
    inputSchema: GenerateLearningAnalogyInputSchema,
    outputSchema: GenerateLearningAnalogyOutputSchema,
  },
  async input => {
    const {output} = await generateLearningAnalogyPrompt(input);
    return output!;
  }
);
