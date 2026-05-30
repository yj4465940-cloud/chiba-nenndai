'use server';
/**
 * @fileOverview An AI agent that provides historical context and social impact explanations for a given earthquake era or event.
 *
 * - aiHistoricalContextExplanation - A function that handles the generation of historical context explanations.
 * - AiHistoricalContextExplanationInput - The input type for the aiHistoricalContextExplanation function.
 * - AiHistoricalContextExplanationOutput - The return type for the aiHistoricalContextExplanation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiHistoricalContextExplanationInputSchema = z.object({
  era: z.string().describe('The historical era, e.g., "鎌倉時代" (Kamakura period).'),
  earthquakeDetails: z
    .string()
    .describe(
      'Specific details about the earthquake event, including date, estimated magnitude (震度), and location in Chiba prefecture. Example: "日付: 1677年11月4日, 震度: 4, 地点: 房総半島沖"'
    ),
});
export type AiHistoricalContextExplanationInput = z.infer<
  typeof AiHistoricalContextExplanationInputSchema
>;

const AiHistoricalContextExplanationOutputSchema = z.object({
  explanation: z
    .string()
    .describe(
      'A comprehensive explanation providing historical context and describing the social impact of the earthquake during the specified era.'
    ),
});
export type AiHistoricalContextExplanationOutput = z.infer<
  typeof AiHistoricalContextExplanationOutputSchema
>;

export async function aiHistoricalContextExplanation(
  input: AiHistoricalContextExplanationInput
): Promise<AiHistoricalContextExplanationOutput> {
  return aiHistoricalContextExplanationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'historicalContextExplanationPrompt',
  input: {schema: AiHistoricalContextExplanationInputSchema},
  output: {schema: AiHistoricalContextExplanationOutputSchema},
  prompt: `You are an expert Japanese historian specializing in natural disasters and their societal impact. Your task is to provide a detailed explanation of the historical context and social impact of an earthquake in Chiba prefecture.

Era: {{{era}}}
Earthquake Details: {{{earthquakeDetails}}}

Based on the provided era and earthquake details, generate a comprehensive explanation that covers:
1.  **Historical Context**: Describe the general historical period, relevant societal structures, political climate, and any concurrent significant events.
2.  **Social Impact**: Explain how this specific earthquake, given its details, would have affected the local population, infrastructure, economy, and daily life in Chiba prefecture during that era. Consider the available technology, disaster preparedness, and societal resilience of the time.

Ensure your explanation is insightful, historically accurate, and easy to understand for a general audience. The response should be in Japanese.`,
});

const aiHistoricalContextExplanationFlow = ai.defineFlow(
  {
    name: 'aiHistoricalContextExplanationFlow',
    inputSchema: AiHistoricalContextExplanationInputSchema,
    outputSchema: AiHistoricalContextExplanationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
