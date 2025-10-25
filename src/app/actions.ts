'use server';

import { audioUploadAndTranscription } from '@/ai/flows/audio-upload-and-transcription';
import { summarizeText } from '@/ai/flows/text-summarization';
import { answerQuestion } from '@/ai/flows/question-answering';
import { highlightAnswer } from '@/ai/flows/answer-highlighting';

export async function handleTranscription(audioDataUri: string) {
  try {
    const { transcription } = await audioUploadAndTranscription({ audioDataUri });
    return { transcription };
  } catch (e: any) {
    return { error: e.message || 'An unknown error occurred during transcription.' };
  }
}

export async function handleSummarization(text: string) {
  try {
    const { summary } = await summarizeText(text);
    return { summary };
  } catch (e: any) {
    return { error: e.message || 'An unknown error occurred during summarization.' };
  }
}

export async function handleQuestionAnswering(transcribedText: string, question: string) {
  try {
    const { answer } = await answerQuestion({ transcribedText, question });
    return { answer };
  } catch (e: any) {
    return { error: e.message || 'An unknown error occurred while answering the question.' };
  }
}

export async function handleHighlighting(transcribedText: string, question: string) {
  try {
    const { highlightedAnswer } = await highlightAnswer({ transcribedText, question });
    return { highlightedAnswer };
  } catch (e: any) {
    return { error: e.message || 'An unknown error occurred while highlighting the answer.' };
  }
}
