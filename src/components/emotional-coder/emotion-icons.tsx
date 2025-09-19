import { cn } from "@/lib/utils";
import { PenTool } from 'lucide-react';

interface EmotionIconProps extends React.SVGProps<SVGSVGElement> {
  emotion: string;
}

const GlitchEffect = ({ children }: { children: React.ReactNode }) => (
  <>
    <g className="translate-x-[-1px] translate-y-[1px] text-accent/70 opacity-80" transform="skewX(-5)">{children}</g>
    <g className="translate-x-[1px] translate-y-[-1px] text-cyan-400/70 opacity-80" transform="skewX(5)">{children}</g>
    <g className="text-foreground/90">{children}</g>
  </>
);

const EmotionIcon = ({ emotion, className, ...props }: EmotionIconProps) => {
  const iconBaseClass = cn("w-10 h-10", className);

  const renderIcon = () => {
    switch (emotion) {
      case 'Joy':
        return (
          <GlitchEffect>
            <path d="M8 14s1.5 2 4 2 4-2 4-2" />
            <path d="M9 9h.01" />
            <path d="M15 9h.01" />
          </GlitchEffect>
        );
      case 'Anger':
        return (
          <GlitchEffect>
            <path d="M16 16s-1.5-2-4-2-4 2-4 2" />
            <path d="m9 10 2-2 2 2" />
            <path d="m15 10-2-2-2 2" />
          </GlitchEffect>
        );
      case 'Sadness':
        return (
          <GlitchEffect>
            <path d="M8 16s1.5-2 4-2 4 2 4 2" />
            <path d="M9 9h.01" />
            <path d="M15 9h.01" />
          </GlitchEffect>
        );
      case 'Frustration':
          return (
            <GlitchEffect>
              <path d="M8 15s1.5-2 4-2 4 2 4 2" />
              <path d="M9 9h.01" />
              <path d="M15 9h.01" />
              <line x1="10" y1="12" x2="14" y2="12" />
            </GlitchEffect>
          );
      case 'Inspiration':
        return (
            <GlitchEffect>
                <path d="M12 2a10 10 0 1 0 10 10" />
                <path d="M12 8v8" />
                <path d="M10 14h4" />
                <path d="m14 12-2-2-2 2" />
                <path d="M12 2v-1" />
                <path d="M12 23v-1" />
                <path d="m19.07 4.93-.7.7" />
                <path d="m5.64 18.36-.7.7" />
                <path d="m22 12-1 0" />
                <path d="m3 12-1 0" />
                <path d="m19.07 19.07-.7-.7" />
                <path d="m5.64 5.64-.7-.7" />
            </GlitchEffect>
        );
      case 'Tiredness':
        return (
            <GlitchEffect>
                <path d="M8 15s1.5-2 4-2 4 2 4 2" />
                <path d="m9 9 2 2 2-2" />
                <path d="m15 9-2 2-2-2" />
            </GlitchEffect>
        );
      case 'Kinetic':
        return (
            <PenTool className={iconBaseClass} {...props} />
        );
      case 'Neutral':
      default:
        return (
          <GlitchEffect>
            <path d="M8 14h8" />
            <path d="M9 9h.01" />
            <path d="M15 9h.01" />
          </GlitchEffect>
        );
    }
  };

  if (emotion === 'Kinetic') {
    return renderIcon();
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={iconBaseClass}
      {...props}
    >
      <circle cx="12" cy="12" r="10" />
      {renderIcon()}
    </svg>
  );
};

export default EmotionIcon;
