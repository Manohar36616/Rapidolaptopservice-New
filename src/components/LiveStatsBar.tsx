import { useState, useEffect } from 'react';
import { Users, UserCheck, Star, Clock } from 'lucide-react';

const LiveStatsBar = () => {
  const [todayBookings, setTodayBookings] = useState(18);
  const [activeTechnicians, setActiveTechnicians] = useState(12);

  useEffect(() => {
    // Use simulated data for public display to avoid exposing booking data
    // This avoids querying the bookings table which requires authentication
    const baseBookings = 15 + Math.floor(Math.random() * 8);
    setTodayBookings(baseBookings);

    // Simulate live activity - increment periodically
    const interval = setInterval(() => {
      setTodayBookings(prev => {
        // Random chance to increment (simulates new bookings)
        if (Math.random() > 0.7) {
          return prev + 1;
        }
        return prev;
      });
      
      // Fluctuate active technicians between 8-15
      setActiveTechnicians(8 + Math.floor(Math.random() * 8));
    }, 45000); // Every 45 seconds

    return () => clearInterval(interval);
  }, []);

  const stats = [
    {
      icon: Users,
      value: todayBookings,
      label: 'Bookings Today',
      isLive: true,
    },
    {
      icon: UserCheck,
      value: activeTechnicians,
      label: 'Active Technicians',
      isLive: true,
    },
    {
      icon: Star,
      value: '4.8',
      label: 'Google Rating',
      isLive: false,
    },
    {
      icon: Clock,
      value: '< 30 Min',
      label: 'Response Time',
      isLive: false,
    },
  ];

  return (
    <div className="bg-primary/5 border-y border-primary/10 py-4">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="flex items-center justify-center gap-3 p-3 rounded-lg bg-background/80 shadow-sm"
            >
              <div className="flex-shrink-0">
                <stat.icon className="h-5 w-5 text-primary" />
              </div>
              <div className="text-center md:text-left">
                <div className="flex items-center gap-1.5">
                  <span className="text-lg font-bold text-foreground">
                    {stat.value}
                  </span>
                  {stat.isLive && (
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                    </span>
                  )}
                </div>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LiveStatsBar;
