'use server';
/**
 * @fileOverview Provides an AI-generated summary of identity threats for security analysts.
 *
 * - threatAlertSummary - A function that generates a concise summary of a detected identity threat.
 * - ThreatAlertSummaryInput - The input type for the threatAlertSummary function.
 * - ThreatAlertSummaryOutput - The return type for the threatAlertSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ThreatAlertSummaryInputSchema = z.object({
  alertId: z.string().describe('Unique identifier for the security alert.'),
  affectedUserIdentifier: z
    .string()
    .describe('Identifier of the user affected by the threat (e.g., username, ID).'),
  socialNetworks: z
    .array(z.string())
    .describe('List of social networks where the threat was detected.'),
  detectedActivityDescription: z
    .string()
    .describe('Detailed description of the detected malicious activity or anomaly.'),
});
export type ThreatAlertSummaryInput = z.infer<typeof ThreatAlertSummaryInputSchema>;

const ThreatAlertSummaryOutputSchema = z.object({
  summary: z
    .string()
    .describe(
      'A concise, AI-generated summary of the identity threat, including affected networks and detected activity.'
    ),
});
export type ThreatAlertSummaryOutput = z.infer<typeof ThreatAlertSummaryOutputSchema>;

export async function threatAlertSummary(input: ThreatAlertSummaryInput): Promise<ThreatAlertSummaryOutput> {
  return threatAlertSummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'threatAlertSummaryPrompt',
  input: {schema: ThreatAlertSummaryInputSchema},
  output: {schema: ThreatAlertSummaryOutputSchema},
  prompt: `You are a security assistant for a threat detection dashboard. Your task is to provide a concise summary of an identity threat based on the provided details. The summary should include the affected user, the social networks involved, and a brief description of the detected malicious activity. The summary should help an analyst rapidly assess the urgency and context.\n\nAlert ID: {{{alertId}}}\nAffected User: {{{affectedUserIdentifier}}}\nSocial Networks: {{{socialNetworks}}}\nDetected Activity: {{{detectedActivityDescription}}}\n\nPlease provide a summary in 2-3 sentences. Do not use markdown.`,
});

const threatAlertSummaryFlow = ai.defineFlow(
  {
    name: 'threatAlertSummaryFlow',
    inputSchema: ThreatAlertSummaryInputSchema,
    outputSchema: ThreatAlertSummaryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
