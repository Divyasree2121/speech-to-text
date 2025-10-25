'use server';
/**
 * @fileOverview An audio upload and transcription AI agent.
 *
 * - audioUploadAndTranscription - A function that handles the audio upload and transcription process.
 * - AudioUploadAndTranscriptionInput - The input type for the audioUploadAndTranscription function.
 * - AudioUploadAndTranscriptionOutput - The return type for the audioUploadAndTranscription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AudioUploadAndTranscriptionInputSchema = z.object({
  audioDataUri: z
    .string()
    .describe(
      "An audio file (mp3, wav), as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type AudioUploadAndTranscriptionInput = z.infer<typeof AudioUploadAndTranscriptionInputSchema>;

const AudioUploadAndTranscriptionOutputSchema = z.object({
  transcription: z.string().describe('The transcription of the audio file.'),
});
export type AudioUploadAndTranscriptionOutput = z.infer<typeof AudioUploadAndTranscriptionOutputSchema>;

export async function audioUploadAndTranscription(input: AudioUploadAndTranscriptionInput): Promise<AudioUploadAndTranscriptionOutput> {
  return audioUploadAndTranscriptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'audioUploadAndTranscriptionPrompt',
  input: {schema: AudioUploadAndTranscriptionInputSchema},
  output: {schema: AudioUploadAndTranscriptionOutputSchema},
  prompt: `You are an expert transcriptionist.

You will transcribe the audio file provided. Return only the transcription. Do not include any additional information or commentary.

Audio: {{media url=audioDataUri}}`,
});

const audioUploadAndTranscriptionFlow = ai.defineFlow(
  {
    name: 'audioUploadAndTranscriptionFlow',
    inputSchema: AudioUploadAndTranscriptionInputSchema,
    outputSchema: AudioUploadAndTranscriptionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
