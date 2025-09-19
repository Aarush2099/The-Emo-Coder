'use client';

import { useState, useTransition, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { EmotionSelector } from '@/components/emotional-coder/emotion-selector';
import { CodeVisualizer } from '@/components/emotional-coder/code-visualizer';
import { getPseudoCode } from '@/lib/actions';
import type { Emotion } from '@/components/emotional-coder/emotion-selector';
import { useToast } from "@/hooks/use-toast";

const emotionBackgrounds: Record<Emotion, string> = {
  Joy: 'from-yellow-400/10 to-background',
  Anger: 'from-red-500/10 to-background',
  Sadness: 'from-blue-500/10 to-background',
  Neutral: 'from-gray-500/10 to-background',
  Frustration: 'from-orange-500/10 to-background',
  Inspiration: 'from-purple-500/10 to-background',
  Tiredness: 'from-slate-600/10 to-background',
};

export default function Home() {
  const [emotion, setEmotion] = useState<Emotion>('Neutral');
  const [intensity, setIntensity] = useState(50);
  const [generatedCode, setGeneratedCode] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleGenerateCode = () => {
    startTransition(async () => {
      const result = await getPseudoCode({ emotion, intensity });
      if (result.success) {
        setGeneratedCode(result.code);
      } else {
        toast({
          variant: "destructive",
          title: "Error",
          description: result.error,
        });
      }
    });
  };

  const [backgroundClass, setBackgroundClass] = useState(emotionBackgrounds['Neutral']);

  useEffect(() => {
    setBackgroundClass(emotionBackgrounds[emotion]);
  }, [emotion]);

  return (
    <main className={`flex min-h-screen w-full flex-col items-center justify-center p-4 sm:p-8 md:p-12 bg-gradient-to-b ${backgroundClass} transition-all duration-1000`}>
      <div className="w-full max-w-4xl space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold font-headline text-foreground/90 tracking-tighter">
            The Emo-Coder
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Translating raw human emotion into visually expressive, chaotic code structures.
          </p>
        </div>

        <Card className="bg-card/80 backdrop-blur-sm border-primary/20 shadow-lg shadow-primary/5">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Emotion Input Matrix</CardTitle>
          </CardHeader>
          <CardContent>
            <EmotionSelector
              selectedEmotion={emotion}
              onEmotionChange={setEmotion}
              intensity={intensity}
              onIntensityChange={setIntensity}
              onSubmit={handleGenerateCode}
              isLoading={isPending}
            />
          </CardContent>
        </Card>

        <CodeVisualizer
          code={generatedCode}
          emotion={emotion}
          intensity={intensity}
          isLoading={isPending}
        />
      </div>
    </main>
  );
}
