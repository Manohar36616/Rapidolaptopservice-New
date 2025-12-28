import { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';

interface CountdownTimerProps {
  variant?: 'compact' | 'full';
  className?: string;
}

const CountdownTimer = ({ variant = 'compact', className = '' }: CountdownTimerProps) => {
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      // End of business day (8 PM IST)
      const endOfDay = new Date();
      endOfDay.setHours(20, 0, 0, 0);

      // If past 8 PM, set to next day
      if (now > endOfDay) {
        endOfDay.setDate(endOfDay.getDate() + 1);
        endOfDay.setHours(20, 0, 0, 0);
      }

      const diff = endOfDay.getTime() - now.getTime();
      
      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft({ hours, minutes, seconds });
    };

    calculateTimeLeft();
    const interval = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(interval);
  }, []);

  const formatNumber = (num: number) => num.toString().padStart(2, '0');

  if (variant === 'compact') {
    return (
      <div className={`flex items-center gap-1.5 text-sm font-medium ${className}`}>
        <Clock className="h-4 w-4 text-destructive animate-pulse" />
        <span className="text-destructive">
          {formatNumber(timeLeft.hours)}:{formatNumber(timeLeft.minutes)}:{formatNumber(timeLeft.seconds)}
        </span>
        <span className="text-muted-foreground">left for same-day service</span>
      </div>
    );
  }

  return (
    <div className={`bg-gradient-to-r from-destructive/10 to-orange-100 dark:from-destructive/20 dark:to-orange-900/20 rounded-lg p-4 ${className}`}>
      <div className="flex items-center justify-center gap-2 mb-2">
        <Clock className="h-5 w-5 text-destructive animate-pulse" />
        <span className="text-sm font-medium text-foreground">Same-Day Service Ends In:</span>
      </div>
      
      <div className="flex justify-center gap-3">
        <div className="text-center">
          <div className="bg-background/80 backdrop-blur rounded-md px-3 py-2 min-w-[60px]">
            <span className="text-2xl font-bold text-destructive">{formatNumber(timeLeft.hours)}</span>
          </div>
          <span className="text-xs text-muted-foreground mt-1">Hours</span>
        </div>
        <span className="text-2xl font-bold text-muted-foreground self-start pt-2">:</span>
        <div className="text-center">
          <div className="bg-background/80 backdrop-blur rounded-md px-3 py-2 min-w-[60px]">
            <span className="text-2xl font-bold text-destructive">{formatNumber(timeLeft.minutes)}</span>
          </div>
          <span className="text-xs text-muted-foreground mt-1">Minutes</span>
        </div>
        <span className="text-2xl font-bold text-muted-foreground self-start pt-2">:</span>
        <div className="text-center">
          <div className="bg-background/80 backdrop-blur rounded-md px-3 py-2 min-w-[60px]">
            <span className="text-2xl font-bold text-destructive">{formatNumber(timeLeft.seconds)}</span>
          </div>
          <span className="text-xs text-muted-foreground mt-1">Seconds</span>
        </div>
      </div>
      
      <p className="text-center text-xs text-muted-foreground mt-3">
        ⚡ Limited technician slots available today
      </p>
    </div>
  );
};

export default CountdownTimer;
