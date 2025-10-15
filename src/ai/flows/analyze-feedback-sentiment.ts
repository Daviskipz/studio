'use server';

/**
 * @fileOverview This file defines a Genkit flow to analyze user feedback sentiment.
 *
 * It uses an LLM to determine the overall sentiment (positive, negative, or neutral) 
 * expressed in the feedback message. This information can then be used to alert
 * city managers about emerging issues.
 *
 * @exports analyzeFeedbackSentiment - The main function to analyze feedback sentiment.
 * @exports AnalyzeFeedbackSentimentInput - The input type for the analyzeFeedbackSentiment function.
 * @exports AnalyzeFeedbackSentimentOutput - The return type for the analyzeFeedbackSentiment function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeFeedbackSentimentInputSchema = z.object({
  feedbackMessage: z.string().describe('The feedback message to analyze.'),
});

export type AnalyzeFeedbackSentimentInput = z.infer<typeof AnalyzeFeedbackSentimentInputSchema>;

const AnalyzeFeedbackSentimentOutputSchema = z.object({
  sentiment: z
    .enum(['positive', 'negative', 'neutral'])
    .describe('The sentiment of the feedback message.'),
  confidence: z
    .number()
    .min(0)
    .max(1)
    .describe('The confidence level of the sentiment analysis (0 to 1).'),
});

export type AnalyzeFeedbackSentimentOutput = z.infer<typeof AnalyzeFeedbackSentimentOutputSchema>;

export async function analyzeFeedbackSentiment(
  input: AnalyzeFeedbackSentimentInput
): Promise<AnalyzeFeedbackSentimentOutput> {
  return analyzeFeedbackSentimentFlow(input);
}

const analyzeFeedbackSentimentPrompt = ai.definePrompt({
  name: 'analyzeFeedbackSentimentPrompt',
  input: {schema: AnalyzeFeedbackSentimentInputSchema},
  output: {schema: AnalyzeFeedbackSentimentOutputSchema},
  prompt: `Analyze the sentiment of the following feedback message. Determine if the sentiment is positive, negative, or neutral. Provide a confidence score between 0 and 1 for your analysis.\n\nFeedback Message: {{{feedbackMessage}}}\n\nReturn the sentiment and confidence score in JSON format.`,
});

const analyzeFeedbackSentimentFlow = ai.defineFlow(
  {
    name: 'analyzeFeedbackSentimentFlow',
    inputSchema: AnalyzeFeedbackSentimentInputSchema,
    outputSchema: AnalyzeFeedbackSentimentOutputSchema,
  },
  async input => {
    const {output} = await analyzeFeedbackSentimentPrompt(input);
    return output!;
  }
);
