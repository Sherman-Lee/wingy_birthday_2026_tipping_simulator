import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Sparkles } from 'lucide-react';
import { useMystery } from '../App';

export default function HomePage() {
  const navigate = useNavigate();
  const { showMystery, setShowMystery } = useMystery();

  const handleTipClick = (percentage: string) => {
    setShowMystery(true);
    navigate({ to: '/try-again' });
  };

  const handleMysteryClick = () => {
    navigate({ to: '/mystery' });
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-bold text-foreground">Leave a birthday dinner tip?</h1>
      </div>

      <div className="grid grid-cols-2 gap-4 md:gap-6">
        <Button
          size="lg"
          onClick={() => handleTipClick('18%')}
          className="h-32 md:h-40 text-3xl md:text-4xl font-bold bg-primary hover:bg-primary/90 transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg"
        >
          18%
        </Button>

        <Button
          size="lg"
          onClick={() => handleTipClick('20%')}
          className="h-32 md:h-40 text-3xl md:text-4xl font-bold bg-primary hover:bg-primary/90 transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg"
        >
          20%
        </Button>

        <Button
          size="lg"
          onClick={() => handleTipClick('22%')}
          className="h-32 md:h-40 text-3xl md:text-4xl font-bold bg-primary hover:bg-primary/90 transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg"
        >
          22%
        </Button>

        <Button
          size="lg"
          onClick={handleMysteryClick}
          disabled={!showMystery}
          className={`h-32 md:h-40 text-2xl md:text-3xl font-bold transition-all duration-500 shadow-lg ${
            showMystery
              ? 'bg-gradient-to-br from-accent via-primary to-accent hover:from-accent/90 hover:via-primary/90 hover:to-accent/90 opacity-100 scale-100 hover:scale-105 active:scale-95'
              : 'opacity-0 scale-75 pointer-events-none'
          }`}
        >
          <span className="flex items-center gap-2">
            <Sparkles className="w-6 h-6" />
            Mystery %
            <Sparkles className="w-6 h-6" />
          </span>
        </Button>
      </div>
    </div>
  );
}
