'use client';

import { useRef, useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Eraser } from 'lucide-react';

interface KineticInputCanvasProps {
  onGestureAnalyzed: (analysis: { intensity: number; emotion: string }) => void;
  isLoading: boolean;
}

export const KineticInputCanvas = ({ onGestureAnalyzed, isLoading }: KineticInputCanvasProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [strokeData, setStrokeData] = useState<{ x: number, y: number, time: number }[]>([]);
  const { toast } = useToast();

  const getCanvasContext = () => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    return canvas.getContext('2d');
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = getCanvasContext();
    if (canvas && ctx) {
      // Resize canvas to fit container
      const container = canvas.parentElement;
      if (container) {
          canvas.width = container.clientWidth;
          canvas.height = 300; // or a value from props
      }

      ctx.strokeStyle = 'hsl(var(--primary))';
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
    }
  }, []);

  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    const pos = getEventPosition(e);
    if (!pos) return;

    setIsDrawing(true);
    setStrokeData([{ x: pos.x, y: pos.y, time: Date.now() }]);
    
    const ctx = getCanvasContext();
    if(ctx) {
        ctx.beginPath();
        ctx.moveTo(pos.x, pos.y);
    }
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing) return;
    e.preventDefault();
    const pos = getEventPosition(e);
    if (!pos) return;

    setStrokeData(prev => [...prev, { x: pos.x, y: pos.y, time: Date.now() }]);

    const ctx = getCanvasContext();
    if (ctx) {
        ctx.lineTo(pos.x, pos.y);
        ctx.stroke();
    }
  };

  const stopDrawing = () => {
    setIsDrawing(false);
    const ctx = getCanvasContext();
    if(ctx) ctx.closePath();
  };
  
  const getEventPosition = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    
    if ('touches' in e.nativeEvent && e.nativeEvent.touches.length > 0) {
        return {
            x: e.nativeEvent.touches[0].clientX - rect.left,
            y: e.nativeEvent.touches[0].clientY - rect.top,
        };
    }
    if ('clientX' in e.nativeEvent) {
        return {
            x: e.nativeEvent.clientX - rect.left,
            y: e.nativeEvent.clientY - rect.top,
        };
    }
    return null;
  }

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = getCanvasContext();
    if (canvas && ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    setStrokeData([]);
  };

  const analyzeGesture = () => {
    if (strokeData.length < 5) {
      toast({
        variant: "destructive",
        title: "Analysis Failed",
        description: "Not enough data to analyze. Please draw a more complex gesture.",
      });
      return;
    }

    // SIMULATED ANALYSIS: This is a placeholder for a real gesture analysis algorithm.
    let totalDistance = 0;
    for (let i = 1; i < strokeData.length; i++) {
        const dx = strokeData[i].x - strokeData[i-1].x;
        const dy = strokeData[i].y - strokeData[i-1].y;
        totalDistance += Math.sqrt(dx*dx + dy*dy);
    }
    const duration = strokeData[strokeData.length-1].time - strokeData[0].time;
    const speed = totalDistance / duration; // pixels per millisecond

    // Map speed to intensity and emotion (very simplified)
    const intensity = Math.min(100, Math.floor(speed * 100));
    let emotion = 'Neutral';
    if (intensity > 75) {
        emotion = 'Anger';
    } else if (intensity > 50) {
        emotion = 'Frustration';
    } else if (intensity > 25) {
        emotion = 'Joy';
    } else {
        emotion = 'Sadness';
    }
    
    onGestureAnalyzed({ intensity, emotion });
  };

  return (
    <Card className="bg-card/80 backdrop-blur-sm border-green-500/20 shadow-lg shadow-green-500/5">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Kinetic Input Canvas</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-muted-foreground">Draw a gesture on the canvas below to express your emotion. Frantic scribbles for anger, smooth waves for calm.</p>
        <div className="rounded-lg border bg-background overflow-hidden cursor-crosshair">
          <canvas
            ref={canvasRef}
            onMouseDown={startDrawing}
            onMouseMove={draw}
            onMouseUp={stopDrawing}
            onMouseLeave={stopDrawing}
            onTouchStart={startDrawing}
            onTouchMove={draw}
            onTouchEnd={stopDrawing}
          />
        </div>
        <div className="flex justify-center gap-4">
            <Button
              onClick={analyzeGesture}
              disabled={isLoading || strokeData.length === 0}
              size="lg"
              className="w-full max-w-xs bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-lg"
            >
              {isLoading ? (
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              ) : (
                'Analyze Gesture'
              )}
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={clearCanvas}
              disabled={isLoading}
            >
              <Eraser className="mr-2 h-5 w-5" />
              Clear
            </Button>
        </div>
      </CardContent>
    </Card>
  );
};
