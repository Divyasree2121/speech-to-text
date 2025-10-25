'use server';

/**
 * @fileOverview Highlights the section in the transcribed text that answers the user's question, 
 * determining the amount of context to include with LLM assistance.
 *
 * - highlightAnswer - A function that takes transcribed text and a question, and returns the highlighted answer with context.
 * - HighlightAnswerInput - The input type for the highlightAnswer function.
 * - HighlightAnswerOutput - The return type for the highlightAnswer function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const HighlightAnswerInputSchema = z.object({
  transcribedText: z
    .string()
    .describe('The transcribed text from the audio file.'),
  question: z.string().describe('The user question about the audio content.'),
});
export type HighlightAnswerInput = z.infer<typeof HighlightAnswerInputSchema>;

const HighlightAnswerOutputSchema = z.object({
  highlightedAnswer: z
    .string()
    .describe(
      'The section of the transcribed text that answers the question, highlighted with surrounding context.'
    ),
});
export type HighlightAnswerOutput = z.infer<typeof HighlightAnswerOutputSchema>;

export async function highlightAnswer(
  input: HighlightAnswerInput
): Promise<HighlightAnswerOutput> {
  return highlightAnswerFlow(input);
}

const highlightAnswerPrompt = ai.definePrompt({
  name: 'highlightAnswerPrompt',
  input: {schema: HighlightAnswerInputSchema},
  output: {schema: HighlightAnswerOutputSchema},
  prompt: `You are given a transcribed text and a question. Your task is to identify the section in the text that answers the question and return that section with some surrounding context.

Transcribed Text: {{{transcribedText}}}
Question: {{{question}}}

Return the highlighted answer with context.`,
});

const highlightAnswerFlow = ai.defineFlow(
  {
    name: 'highlightAnswerFlow',
    inputSchema: HighlightAnswerInputSchema,
    outputSchema: HighlightAnswerOutputSchema,
  },
  async input => {
    const {output} = await highlightAnswerPrompt(input);
    if (!output) {
      return {highlightedAnswer: ''};
    }
    return output;
  }
);
