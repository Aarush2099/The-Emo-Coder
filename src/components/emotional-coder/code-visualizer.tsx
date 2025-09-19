'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import type { Emotion } from './emotion-selector';
import { cn } from '@/lib/utils';

interface CodeVisualizerProps {
  code: string | null;
  emotion: Emotion;
  intensity: number;
  isLoading: boolean;
}

const emotionStyles: Record<Emotion, { base: string; intensity: string }> = {
  Joy: { base: 'text-yellow-300', intensity: 'animate-pulse' },
  Anger: { base: 'text-red-400', intensity: 'animate-shake' },
  Sadness: { base: 'text-blue-300', intensity: 'animate-slow-fade' },
  Neutral: { base: 'text-gray-200', intensity: '' },
  Frustration: { base: 'text-orange-400', intensity: 'animate-jitter' },
  Inspiration: { base: 'text-purple-300', intensity: 'animate-glow' },
  Tiredness: { base: 'text-slate-400 opacity-60', intensity: 'animate-slow-fade' },
};

const CodeVisualizer = ({ code, emotion, intensity, isLoading }: CodeVisualizerProps) => {
  const styles = emotionStyles[emotion];
  
  // Apply intensity animation only if intensity is high enough
  const codeStyle = cn(
    styles.base,
    intensity > 60 ? styles.intensity : ''
  );
  
  const animationDuration = `${Math.max(0.2, 1.5 - intensity / 100)}s`;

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
          <p className="text-sm">Select an emotion or use the kinetic canvas.</p>
        </div>
      );
    }

    return (
      <pre className="h-full overflow-auto">
        <code
          className={`font-code text-sm whitespace-pre-wrap ${codeStyle}`}
          style={{ animationDuration }}
        >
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
