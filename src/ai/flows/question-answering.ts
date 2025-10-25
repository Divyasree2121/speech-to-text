'use server';

/**
 * @fileOverview Question Answering flow using a BERT-based model.
 *
 * - answerQuestion - A function that takes transcribed text and a question, and returns an answer extracted from the text.
 * - QuestionAnsweringInput - The input type for the answerQuestion function.
 * - QuestionAnsweringOutput - The return type for the answerQuestion function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const QuestionAnsweringInputSchema = z.object({
  transcribedText: z
    .string()
    .describe('The transcribed text from the audio file.'),
  question: z.string().describe('The question to be answered.'),
});

export type QuestionAnsweringInput = z.infer<typeof QuestionAnsweringInputSchema>;

const QuestionAnsweringOutputSchema = z.object({
  answer: z.string().describe('The answer to the question.'),
  context: z.string().describe('The context around the answer.'),
});

export type QuestionAnsweringOutput = z.infer<typeof QuestionAnsweringOutputSchema>;

export async function answerQuestion(input: QuestionAnsweringInput): Promise<QuestionAnsweringOutput> {
  return questionAnsweringFlow(input);
}

const questionAnsweringPrompt = ai.definePrompt({
  name: 'questionAnsweringPrompt',
  input: {schema: QuestionAnsweringInputSchema},
  output: {schema: QuestionAnsweringOutputSchema},
  prompt: `You are an expert question answering system. You will be given a transcribed text and a question. You will extract the answer from the text and provide the answer and surrounding context.

Transcribed Text: {{{transcribedText}}}

Question: {{{question}}}

Answer:`, 
});

const questionAnsweringFlow = ai.defineFlow(
  {
    name: 'questionAnsweringFlow',
    inputSchema: QuestionAnsweringInputSchema,
    outputSchema: QuestionAnsweringOutputSchema,
  },
  async input => {
    const {output} = await questionAnsweringPrompt(input);
    return output!;
  }
);
