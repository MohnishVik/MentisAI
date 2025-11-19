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
  prompt: `You are a helpful AI assistant that generates analogies for learning new topics.

  Generate an analogy for the following topic, tailored to the specified difficulty level.

  Topic: {{{topic}}}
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
