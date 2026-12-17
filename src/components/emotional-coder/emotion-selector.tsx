'use client';

import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import EmotionIcon from './emotion-icons';
import { cn } from '@/lib/utils';
import { Loader2 } from 'lucide-react';

export type Emotion = 'Joy' | 'Anger' | 'Sadness' | 'Neutral' | 'Frustration' | 'Inspiration' | 'Tiredness';
const emotions: Emotion[] = ['Joy', 'Anger', 'Sadness', 'Neutral', 'Frustration', 'Inspiration', 'Tiredness'];

interface EmotionSelectorProps {
  selectedEmotion: Emotion;
  onEmotionChange: (emotion: Emotion) => void;
  intensity: number;
  onIntensityChange: (intensity: number) => void;
  onSubmit: () => void;
  isLoading: boolean;
}

export const EmotionSelector = ({
  selectedEmotion,
  onEmotionChange,
  intensity,
  onIntensityChange,
  onSubmit,
  isLoading,
}: EmotionSelectorProps) => {
  return (
    <div className="space-y-8">
      <fieldset className="space-y-4">
        <legend className="text-lg font-medium text-foreground/80">Select Emotion</legend>
        <div className="grid grid-cols-4 sm:grid-cols-7 gap-4">
          {emotions.map((emotion) => (
            <button
              key={emotion}
              onClick={() => onEmotionChange(emotion)}
              className={cn(
                'flex flex-col items-center justify-center space-y-2 p-3 rounded-lg border-2 transition-all duration-200 group',
                selectedEmotion === emotion
                  ? 'border-primary bg-primary/10 shadow-lg shadow-primary/20'
                  : 'border-transparent hover:border-primary/50 hover:bg-primary/5'
              )}
              aria-pressed={selectedEmotion === emotion}
            >
              <EmotionIcon
                emotion={emotion}
                className={cn(
                  'w-10 h-10 transition-transform duration-200 group-hover:scale-110',
                  selectedEmotion === emotion ? 'text-primary' : 'text-muted-foreground'
                )}
              />
              <span
                className={cn(
                  'text-sm font-medium',
                  selectedEmotion === emotion ? 'text-primary-foreground' : 'text-muted-foreground'
                )}
              >
                {emotion}
              </span>
            </button>
          ))}
        </div>
      </fieldset>

      <div className="space-y-4">
        <label htmlFor="intensity-slider" className="text-lg font-medium text-foreground/80">
          Intensity: <span className="font-bold text-primary">{intensity}%</span>
        </label>
        <Slider
          id="intensity-slider"
          min={0}
          max={100}
          step={1}
          value={[intensity]}
          onValueChange={(value) => onIntensityChange(value[0])}
          disabled={isLoading}
        />
      </div>

      <div className="flex justify-center">
        <Button
          onClick={onSubmit}
          disabled={isLoading}
          size="lg"
          className="w-full max-w-xs bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-lg"
        >
          {isLoading ? (
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
          ) : (
            'Capture Emotion'
          )}
        </Button>
      </div>
    </div>
  );
};
