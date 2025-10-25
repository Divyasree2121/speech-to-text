import { AudioWaveformIcon } from './icons';

export default function AppHeader() {
  return (
    <header className="px-4 sm:px-6 lg:px-8 py-4 border-b">
      <div className="max-w-7xl mx-auto flex items-center gap-3">
        <AudioWaveformIcon className="h-8 w-8 text-primary" />
        <h1 className="text-2xl font-headline font-bold text-foreground">
          Audio Insights
        </h1>
      </div>
    </header>
  );
}
