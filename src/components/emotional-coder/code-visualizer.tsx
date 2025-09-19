'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import type { Emotion } from './emotion-selector';

interface CodeVisualizerProps {
  code: string | null;
  emotion: Emotion;
  intensity: number;
  isLoading: boolean;
}

const emotionStyles: Record<Emotion, string> = {
  Joy: 'text-yellow-300 animate-pulse',
  Anger: 'text-red-400 animate-shake',
  Sadness: 'text-blue-300 animate-slow-fade',
  Neutral: 'text-gray-200',
  Frustration: 'text-orange-400 animate-jitter',
  Inspiration: 'text-purple-300 animate-glow',
  Tiredness: 'text-slate-400 opacity-60',
};

const CodeVisualizer = ({ code, emotion, isLoading }: CodeVisualizerProps) => {
  const codeStyle = emotionStyles[emotion];

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="space-y-2">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-[80%]" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-[60%]" />
          <Skeleton className="h-4 w-[90%]" />
        </div>
      );
    }

    if (!code) {
      return (
        <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground">
          <p className="text-lg">Awaiting Emotional Input</p>
          <p className="text-sm">Select an emotion and intensity, then press "Capture Emotion".</p>
        </div>
      );
    }

    return (
      <pre className="h-full overflow-auto">
        <code className={`font-code text-sm whitespace-pre-wrap ${codeStyle}`}>
          {code}
        </code>
      </pre>
    );
  };

  return (
    <Card className="bg-black/80 backdrop-blur-sm border-primary/20 shadow-lg shadow-black/20 min-h-[300px]">
      <CardContent className="p-4 h-full">
        {renderContent()}
      </CardContent>
    </Card>
  );
};

export { CodeVisualizer };
