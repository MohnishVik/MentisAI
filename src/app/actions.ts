"use server";

import { generateLearningAnalogy } from "@/ai/flows/generate-learning-analogy";

interface ActionInput {
  topic: string;
}

interface ActionResult {
  analogy?: string;
  error?: string;
}

export async function getAnalogyAction(
  input: ActionInput
): Promise<ActionResult> {
  const { topic } = input;

  try {
    // Call the Genkit flow to generate the analogy
    const result = await generateLearningAnalogy({
      topic,
      difficulty: "easy",
    });

    return { analogy: result.analogy };
  } catch (error: any) {
    console.error("Error in getAnalogyAction:", error);
    return {
      error: error.message || "An unexpected error occurred on the server.",
    };
  }
}
