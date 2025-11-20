
'use server';
/**
 * @fileoverview A flow for generating analogies for a given topic.
 *
 * This file defines a Genkit flow that uses an AI model to generate a simple
 * analogy for a specified topic. It includes input and output schemas, the
 * AI prompt, and the flow definition itself.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

// 1. Define the input schema
const AnalogyInputSchema = z.object({
  topic: z.string().describe('The topic to generate an analogy for.'),
});
export type AnalogyInput = z.infer<typeof AnalogyInputSchema>;

// 2. Define the output schema
const AnalogyOutputSchema = z.string().describe('The generated analogy.');
export type AnalogyOutput = z.infer<typeof AnalogyOutputSchema>;

// 3. Define the main exported function
export async function generateAnalogy(
  input: AnalogyInput
): Promise<AnalogyOutput> {
  return analogyFlow(input);
}

// 4. Define the Genkit prompt
const analogyPrompt = ai.definePrompt(
  {
    name: 'analogyPrompt',
    input: { schema: AnalogyInputSchema },
    output: { schema: AnalogyOutputSchema },
    prompt: `You are an expert in simplifying complex topics.
Create a simple, one-sentence analogy for the following topic: {{{topic}}}.

Example:
Topic: "Mitochondria"
Analogy: "Mitochondria are like the power plants of the cell, generating the energy it needs to function."
`,
  },
  async (input) => {
    // In a real application, you would make a call to an LLM here.
    // For this demo, we'll return a stubbed response.
    // Replace this with your actual LLM call, e.g.:
    // const { output } = await ai.generate({ ... });
    // return output;

    // TODO: Replace with a real LLM call and API key management.
    console.log(`Generating analogy for topic: ${input.topic}`);
    await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate network delay

    if (input.topic.toLowerCase() === 'hippocampus') {
      return "Think of the hippocampus like a librarian. It doesn't store all the books (memories) itself, but it knows exactly where to find them on the shelves of your brain.";
    }

    return `The topic "${input.topic}" is like a complex machine with many interconnected parts, each playing a vital role in its overall function.`;
  }
);


// 5. Define the Genkit flow
const analogyFlow = ai.defineFlow(
  {
    name: 'analogyFlow',
    inputSchema: AnalogyInputSchema,
    outputSchema: AnalogyOutputSchema,
  },
  async (input) => {
    // Here, you could add additional logic, such as checking user consent
    // from Firestore before calling the AI prompt.

    // For example:
    // const hasConsent = await checkUserConsent(userId, 'llm');
    // if (!hasConsent) {
    //   throw new Error('User has not consented to LLM usage.');
    // }

    const analogy = await analogyPrompt(input);
    return analogy;
  }
);
