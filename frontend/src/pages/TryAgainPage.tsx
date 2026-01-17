import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Heart } from 'lucide-react';

export default function TryAgainPage() {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate({ to: '/' });
  };

  return (
    <div className="w-full max-w-2xl mx-auto text-center space-y-8">
      <div className="space-y-4">
        <h1 className="text-4xl md:text-6xl font-bold text-foreground">Oops!</h1>
        <p className="text-xl md:text-2xl text-muted-foreground">That wasn't quite right...</p>
      </div>

      <Button
        size="lg"
        onClick={handleClick}
        className="h-32 md:h-40 w-full max-w-md text-2xl md:text-3xl font-bold bg-primary hover:bg-primary/90 transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg"
      >
        <span className="flex items-center gap-3">
          Sorry please try again
          <Heart className="w-8 h-8 fill-current" />
        </span>
      </Button>
    </div>
  );
}
