'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { handleTranscription, handleSummarization, handleQuestionAnswering, handleHighlighting } from './actions';
import { BrainCircuit, Copy, FileAudio, Loader2, Sparkles, UploadCloud, Wand2 } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import AppHeader from '@/components/header';
import { cn } from '@/lib/utils';

const HighlightedText = ({ text, highlight }: { text: string; highlight: string }) => {
  if (!highlight || !text) {
    return <>{text}</>;
  }
  // Escape special characters in the highlight string for regex
  const escapedHighlight = highlight.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const parts = text.split(new RegExp(`(${escapedHighlight})`, 'gi'));
  return (
    <>
      {parts.map((part, i) =>
        part.toLowerCase() === highlight.toLowerCase() ? (
          <mark key={i} className="bg-accent/30 rounded">
            {part}
          </mark>
        ) : (
          part
        )
      )}
    </>
  );
};

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [transcription, setTranscription] = useState<string>('');
  const [summary, setSummary] = useState<string>('');
  const [question, setQuestion] = useState<string>('');
  const [answer, setAnswer] = useState<string>('');
  const [highlightedAnswer, setHighlightedAnswer] = useState<string>('');
  
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [isSummarizing, setIsSummarizing] = useState(false);
  const [isAnswering, setIsAnswering] = useState(false);
  
  const { toast } = useToast();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      if (selectedFile.type === 'audio/mpeg' || selectedFile.type === 'audio/wav') {
        setFile(selectedFile);
      } else {
        toast({
          variant: 'destructive',
          title: 'Invalid File Type',
          description: 'Please upload an MP3 or WAV audio file.',
        });
      }
    }
  };

  const onTranscribe = async () => {
    if (!file) return;

    setIsTranscribing(true);
    setTranscription('');
    setSummary('');
    setQuestion('');
    setAnswer('');
    setHighlightedAnswer('');

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = async () => {
      const dataUri = reader.result as string;
      const result = await handleTranscription(dataUri);
      if (result.error) {
        toast({ variant: 'destructive', title: 'Transcription Failed', description: result.error });
      } else if (result.transcription) {
        setTranscription(result.transcription);
        toast({ title: 'Transcription Successful', description: 'Your audio has been converted to text.' });
      }
      setIsTranscribing(false);
    };
    reader.onerror = () => {
      toast({ variant: 'destructive', title: 'File Read Error', description: 'Could not read the selected file.' });
      setIsTranscribing(false);
    };
  };

  const onSummarize = async () => {
    if (!transcription) return;

    setIsSummarizing(true);
    setSummary('');
    const result = await handleSummarization(transcription);
    if (result.error) {
      toast({ variant: 'destructive', title: 'Summarization Failed', description: result.error });
    } else if (result.summary) {
      setSummary(result.summary);
    }
    setIsSummarizing(false);
  };

  const onAskQuestion = async () => {
    if (!transcription || !question) return;

    setIsAnswering(true);
    setAnswer('');
    setHighlightedAnswer('');

    try {
      const [answerResult, highlightResult] = await Promise.all([
        handleQuestionAnswering(transcription, question),
        handleHighlighting(transcription, question),
      ]);

      if (answerResult.error || highlightResult.error) {
        toast({ variant: 'destructive', title: 'Q&A Failed', description: answerResult.error || highlightResult.error });
      } else {
        setAnswer(answerResult.answer || 'No answer found.');
        setHighlightedAnswer(highlightResult.highlightedAnswer || '');
      }
    } catch (error) {
      toast({ variant: 'destructive', title: 'An unexpected error occurred.', description: 'Please try again.' });
    } finally {
      setIsAnswering(false);
    }
  };

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text).then(() => {
      toast({ title: `${type} copied to clipboard!` });
    }).catch(() => {
      toast({ variant: 'destructive', title: 'Failed to copy' });
    });
  };

  return (
    <div className="flex flex-col min-h-screen bg-background font-body text-foreground">
      <AppHeader />
      <main className="flex-1 p-4 sm:p-6 md:p-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          
          <div className="space-y-8">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-headline text-2xl">
                  <UploadCloud className="text-primary" />
                  1. Upload & Transcribe
                </CardTitle>
                <CardDescription>Upload an MP3 or WAV file to convert it into text.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col sm:flex-row gap-4 items-center">
                  <label htmlFor="audio-upload" className="flex-1 w-full sm:w-auto">
                    <Input id="audio-upload" type="file" accept="audio/mpeg,audio/wav" onChange={handleFileChange} className="cursor-pointer file:text-primary file:font-semibold" />
                  </label>
                  <Button onClick={onTranscribe} disabled={!file || isTranscribing} className="w-full sm:w-auto">
                    {isTranscribing ? <Loader2 className="animate-spin" /> : <Wand2 />}
                    <span>{isTranscribing ? 'Transcribing...' : 'Transcribe'}</span>
                  </Button>
                </div>
                {file && !isTranscribing && (
                  <p className="text-sm text-muted-foreground mt-4 flex items-center gap-2">
                    <FileAudio className="text-primary" />
                    <span>Selected: {file.name}</span>
                  </p>
                )}
              </CardContent>
            </Card>

            <Card className={cn("transition-opacity duration-500", !isTranscribing && !transcription ? "opacity-50" : "opacity-100")}>
              <CardHeader>
                <CardTitle className="font-headline text-2xl">Transcription</CardTitle>
                <CardDescription>The text converted from your audio file.</CardDescription>
              </CardHeader>
              <CardContent className="min-h-[200px] relative">
                {isTranscribing ? (
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-[90%]" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-[85%]" />
                  </div>
                ) : transcription ? (
                  <div className="prose prose-sm max-w-none text-foreground/90 h-80 overflow-y-auto p-2 rounded-md bg-muted/30 border">
                    <p className="whitespace-pre-wrap leading-relaxed">
                      <HighlightedText text={transcription} highlight={highlightedAnswer} />
                    </p>
                  </div>
                ) : (
                  <div className="flex items-center justify-center h-full text-muted-foreground">
                    <p>Transcription will appear here.</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          <div className="space-y-8">
            <Card className={cn("transition-opacity duration-500", !transcription ? "opacity-50 pointer-events-none" : "opacity-100")}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-headline text-2xl">
                  <Sparkles className="text-primary" />
                  2. Generate Summary
                </CardTitle>
                <CardDescription>Get a concise summary of the transcribed text.</CardDescription>
              </CardHeader>
              <CardContent>
                <Button onClick={onSummarize} disabled={isSummarizing || !transcription} className="w-full">
                  {isSummarizing ? <Loader2 className="animate-spin" /> : <Wand2 />}
                  <span>{isSummarizing ? 'Summarizing...' : 'Summarize Text'}</span>
                </Button>
              </CardContent>
              {isSummarizing || summary ? (
                <CardFooter className="flex-col items-start gap-2">
                  <h3 className="font-semibold">Generated Summary:</h3>
                  {isSummarizing ? (
                    <div className="w-full space-y-2">
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-[90%]" />
                    </div>
                  ) : (
                    <div className="relative w-full">
                      <Textarea value={summary} readOnly className="h-32 bg-muted/30" />
                      <Button variant="ghost" size="icon" className="absolute top-2 right-2" onClick={() => copyToClipboard(summary, 'Summary')}>
                        <Copy />
                      </Button>
                    </div>
                  )}
                </CardFooter>
              ) : null}
            </Card>
            
            <Card className={cn("transition-opacity duration-500", !transcription ? "opacity-50 pointer-events-none" : "opacity-100")}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-headline text-2xl">
                  <BrainCircuit className="text-primary" />
                  3. Ask a Question
                </CardTitle>
                <CardDescription>Get answers based on the content of the audio.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Textarea
                  placeholder="Ask a question about the audio..."
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  disabled={!transcription}
                />
                <Button onClick={onAskQuestion} disabled={!question || isAnswering || !transcription} className="w-full">
                  {isAnswering ? <Loader2 className="animate-spin" /> : null}
                  <span>{isAnswering ? 'Searching...' : 'Ask Question'}</span>
                </Button>
              </CardContent>
              {isAnswering || answer ? (
                <CardFooter className="flex-col items-start gap-2">
                  <h3 className="font-semibold">Answer:</h3>
                  {isAnswering ? (
                     <div className="w-full space-y-2">
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-[70%]" />
                    </div>
                  ) : (
                    <p className="text-sm text-foreground/80 p-4 bg-muted/30 rounded-md w-full">{answer}</p>
                  )}
                </CardFooter>
              ) : null}
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
