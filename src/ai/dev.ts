import { config } from 'dotenv';
config();

import '@/ai/flows/text-summarization.ts';
import '@/ai/flows/audio-upload-and-transcription.ts';
import '@/ai/flows/answer-highlighting.ts';
import '@/ai/flows/question-answering.ts';