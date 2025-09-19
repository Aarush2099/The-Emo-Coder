'use client';

import { useState, useTransition, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { EmotionSelector, Emotion } from '@/components/emotional-coder/emotion-selector';
import { KineticInputCanvas } from '@/components/emotional-coder/kinetic-input-canvas';
import { CodeVisualizer } from '@/components/emotional-coder/code-visualizer';
import { getPseudoCode } from '@/lib/actions';
import { useToast } from "@/hooks/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import EmotionIcon from '@/components/emotional-coder/emotion-icons';

const emotionBackgrounds: Record<Emotion | 'Kinetic', string> = {
  Joy: 'from-yellow-400/10 to-background',
  Anger: 'from-red-500/10 to-background',
  Sadness: 'from-blue-500/10 to-background',
  Neutral: 'from-gray-500/10 to-background',
  Frustration: 'from-orange-500/10 to-background',
  Inspiration: 'from-purple-500/10 to-background',
  Tiredness: 'from-slate-600/10 to-background',
  Kinetic: 'from-green-500/10 to-background',
};

export default function Home() {
  const [emotion, setEmotion] = useState<Emotion>('Neutral');
  const [intensity, setIntensity] = useState(50);
  const [generatedCode, setGeneratedCode] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const [inputMode, setInputMode] = useState<'emotion' | 'kinetic'>('emotion');
  const { toast } = useToast();

  const handleGenerateCode = () => {
    startTransition(async () => {
      const result = await getPseudoCode({ emotion, intensity });
      if (result.success) {
        setGeneratedCode(result.code || null);
      } else {
        toast({
          variant: "destructive",
          title: "Error",
          description: result.error,
        });
      }
    });
  };
  
  const handleGestureAnalyzed = (analysis: { intensity: number; emotion: string }) => {
    setEmotion(analysis.emotion as Emotion);
    setIntensity(analysis.intensity);
    toast({
      title: "Gesture Analyzed",
      description: `Emotion set to ${analysis.emotion} with ${analysis.intensity}% intensity.`,
    });
    setInputMode('emotion');
    
    // Use a timeout to allow the tab to switch before generating code
    setTimeout(() => {
        handleGenerateCode();
    }, 100);
  };

  const [backgroundClass, setBackgroundClass] = useState(emotionBackgrounds['Neutral']);

  useEffect(() => {
    setBackgroundClass(emotionBackgrounds[inputMode === 'kinetic' ? 'Kinetic' : emotion]);
  }, [emotion, inputMode]);

  return (
    <main className={`flex min-h-screen w-full flex-col items-center justify-center p-4 sm:p-8 md:p-12 bg-gradient-to-b ${backgroundClass} transition-all duration-1000`}>
      <div className="w-full max-w-4xl space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold font-headline text-foreground/90 tracking-tighter">
            Emo-Coder: The Sentient Syntax Weave
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            An interactive spectacle where code is not merely written, but felt into existence, creating living, adapting, and visually breathtaking digital artifacts.
          </p>
        </div>

        <Tabs value={inputMode} onValueChange={(value) => setInputMode(value as 'emotion' | 'kinetic')} className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="emotion">
                <EmotionIcon emotion="Neutral" className="w-4 h-4 mr-2" />
                Emotion Matrix
            </TabsTrigger>
            <TabsTrigger value="kinetic">
                <EmotionIcon emotion="Kinetic" className="w-4 h-4 mr-2" />
                Kinetic Input
            </TabsTrigger>
          </TabsList>
          <TabsContent value="emotion">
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
          </TabsContent>
          <TabsContent value="kinetic">
            <KineticInputCanvas onGestureAnalyzed={handleGestureAnalyzed} isLoading={isPending} />
          </TabsContent>
        </Tabs>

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
