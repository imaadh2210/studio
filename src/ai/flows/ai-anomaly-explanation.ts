'use server';
/**
 * @fileOverview Provides a Genkit flow to explain why a user's behavior is flagged as anomalous.
 *
 * - explainAnomaly - A function that generates a natural language explanation for an anomaly.
 * - AIAnomalyExplanationInput - The input type for the explainAnomaly function.
 * - AIAnomalyExplanationOutput - The return type for the explainAnomaly function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AIAnomalyExplanationInputSchema = z.object({
  userName: z.string().describe("The name of the user whose behavior is being analyzed."),
  typicalBehavior: z.string().describe("A description of the user's typical behavior patterns."),
  anomalousBehavior: z.string().describe("A description of the detected anomalous behavior."),
  anomalyScore: z.number().describe("The calculated anomaly score, indicating the severity of the anomaly."),
});
export type AIAnomalyExplanationInput = z.infer<typeof AIAnomalyExplanationInputSchema>;

const AIAnomalyExplanationOutputSchema = z.object({
  explanation: z.string().describe("A concise, natural language explanation of why the user's behavior is anomalous."),
  keyDeviations: z.array(z.string()).describe("A list of specific deviations from the user's typical patterns."),
});
export type AIAnomalyExplanationOutput = z.infer<typeof AIAnomalyExplanationOutputSchema>;

export async function explainAnomaly(input: AIAnomalyExplanationInput): Promise<AIAnomalyExplanationOutput> {
  return aiAnomalyExplanationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiAnomalyExplanationPrompt',
  input: { schema: AIAnomalyExplanationInputSchema },
  output: { schema: AIAnomalyExplanationOutputSchema },
  prompt: `As a security analyst, I need to understand why a user's behavior is flagged as anomalous. Your task is to provide a concise, natural language explanation, detailing the specific deviations from their typical patterns, so I can quickly understand the potential threat.

User Name: {{{userName}}}
Typical Behavior: {{{typicalBehavior}}}
Anomalous Behavior Detected: {{{anomalousBehavior}}}
Anomaly Score: {{{anomalyScore}}}

Based on the above information, explain the anomaly and list the key deviations. Focus on clarity and conciseness, highlighting why the new behavior is unusual compared to their established patterns.`,
});

const aiAnomalyExplanationFlow = ai.defineFlow(
  {
    name: 'aiAnomalyExplanationFlow',
    inputSchema: AIAnomalyExplanationInputSchema,
    outputSchema: AIAnomalyExplanationOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
