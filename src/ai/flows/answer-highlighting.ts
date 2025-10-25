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

const determineContextTool = ai.defineTool({
  name: 'determineContext',
  description: 'Determines the appropriate amount of context to include around an answer in a text.',
  inputSchema: z.object({
    text: z.string().describe('The text containing the answer.'),
    question: z.string().describe('The question that the answer addresses.'),
    answer: z.string().describe('The specific answer found within the text.'),
  }),
  outputSchema: z.string().describe('The answer with the determined context.'),
},
async (input) => {
    // This is a placeholder implementation.
    // In a real application, you might use an LLM to determine the best context.
    const { text, answer } = input;
    const answerIndex = text.indexOf(answer);

    if (answerIndex === -1) {
        return answer;
    }

    const contextStart = Math.max(0, answerIndex - 100); // 100 characters before
    const contextEnd = Math.min(text.length, answerIndex + answer.length + 100); // 100 characters after

    return text.substring(contextStart, contextEnd);
});

const highlightAnswerPrompt = ai.definePrompt({
  name: 'highlightAnswerPrompt',
  input: {schema: HighlightAnswerInputSchema},
  output: {schema: HighlightAnswerOutputSchema},
  tools: [determineContextTool],
  prompt: `You are given a transcribed text and a question. Your task is to identify the section in the text that answers the question and highlight it with surrounding context.

Transcribed Text: {{{transcribedText}}}
Question: {{{question}}}

Use the determineContext tool to determine the correct amount of context.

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
    return output!;
  }
);
