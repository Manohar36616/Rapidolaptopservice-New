
import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Star, Users, Clock, Shield, CheckCircle, TrendingUp } from "lucide-react";

interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  service: string;
  date: string;
  verified: boolean;
  avatar?: string;
}

interface BookingActivity {
  service: string;
  location: string;
  timeAgo: string;
}

const TrustIndicators = () => {
  const [recentBookings, setRecentBookings] = useState<BookingActivity[]>([]);
  const [liveCount, setLiveCount] = useState(23);

  const reviews: Review[] = [
    {
      id: "1",
      name: "Arjun Reddy",
      rating: 5,
      comment: "Excellent screen replacement service! Technician was professional and completed work in 2 hours.",
      service: "Screen Replacement",
      date: "2 days ago",
      verified: true,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face"
    },
    {
      id: "2",
      name: "Priya M",
      rating: 5,
      comment: "Quick battery replacement at my doorstep. Very satisfied with the service quality.",
      service: "Battery Replacement",
      date: "1 week ago",
      verified: true,
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b193?w=100&h=100&fit=crop&crop=face"
    },
    {
      id: "3",
      name: "Rakesh Kumar",
      rating: 4,
      comment: "Good service for keyboard repair. Technician explained the issue clearly.",
      service: "Keyboard Repair",
      date: "3 days ago",
      verified: true
    }
  ];

  const bookingActivities: BookingActivity[] = [
    { service: "Screen Replacement", location: "Kukatpally", timeAgo: "2 min ago" },
    { service: "Battery Replacement", location: "Miyapur", timeAgo: "5 min ago" },
    { service: "Keyboard Repair", location: "KPHB Colony", timeAgo: "8 min ago" },
    { service: "Virus Removal", location: "Chandanagar", timeAgo: "12 min ago" }
  ];

  useEffect(() => {
    // Simulate live booking activity
    const interval = setInterval(() => {
      const randomActivity = bookingActivities[Math.floor(Math.random() * bookingActivities.length)];
      setRecentBookings(prev => [
        { ...randomActivity, timeAgo: "Just now" },
        ...prev.slice(0, 4)
      ]);
      setLiveCount(prev => prev + Math.floor(Math.random() * 3));
    }, 15000);

    // Initialize with some activities
    setRecentBookings(bookingActivities.slice(0, 3));

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6">
      {/* Live Activity Counter */}
      <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <Users className="h-6 w-6 text-green-600" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full animate-pulse" />
              </div>
              <div>
                <p className="font-semibold text-green-800">{liveCount} people viewing services</p>
                <p className="text-sm text-green-600">in the last hour</p>
              </div>
            </div>
            <Badge className="bg-green-100 text-green-800">
              <TrendingUp className="h-3 w-3 mr-1" />
              Live
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Recent Bookings Activity */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center mb-3">
            <Clock className="h-5 w-5 mr-2 text-blue-600" />
            <h3 className="font-semibold">Recent Bookings</h3>
          </div>
          <div className="space-y-3">
            {recentBookings.map((booking, index) => (
              <div key={index} className="flex items-center justify-between text-sm">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-gray-600">
                    <strong>{booking.service}</strong> booked in {booking.location}
                  </span>
                </div>
                <span className="text-gray-500">{booking.timeAgo}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Trust Badges */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: Shield, label: "100% Safe", subtitle: "Verified technicians" },
          { icon: CheckCircle, label: "500+ Repairs", subtitle: "This month" },
          { icon: Star, label: "4.8 Rating", subtitle: "Average rating" },
          { icon: Users, label: "2000+ Customers", subtitle: "Trust us" }
        ].map((badge, index) => (
          <Card key={index} className="text-center">
            <CardContent className="p-4">
              <badge.icon className="h-8 w-8 mx-auto mb-2 text-blue-600" />
              <p className="font-semibold text-sm">{badge.label}</p>
              <p className="text-xs text-gray-500">{badge.subtitle}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Customer Reviews */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center mb-4">
            <Star className="h-5 w-5 mr-2 text-yellow-500" />
            <h3 className="font-semibold">What Our Customers Say</h3>
          </div>
          <div className="space-y-4">
            {reviews.map((review) => (
              <div key={review.id} className="border-l-4 border-blue-500 pl-4">
                <div className="flex items-start space-x-3">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={review.avatar} alt={review.name} />
                    <AvatarFallback>{review.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center space-x-2">
                        <h4 className="font-medium text-sm">{review.name}</h4>
                        {review.verified && (
                          <CheckCircle className="h-4 w-4 text-green-500" />
                        )}
                      </div>
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-3 w-3 ${
                              i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 mb-1">{review.comment}</p>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>Service: {review.service}</span>
                      <span>{review.date}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default TrustIndicators;
