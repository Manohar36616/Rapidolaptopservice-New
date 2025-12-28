
import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Calendar } from "@/components/ui/calendar";
import { Clock, Star, MapPin, CheckCircle } from "lucide-react";
import { format } from "date-fns";
import { supabase } from "@/integrations/supabase/client";
import { Professional } from "@/types/db";
import { Skeleton } from "@/components/ui/skeleton";

interface TimeSlot {
  id: string;
  time: string;
  available: boolean;
  price?: number;
}

interface ProfessionalSelectionProps {
  onSelect: (professionalId: string, date: Date, timeSlot: string) => void;
}

const ProfessionalSelection = ({ onSelect }: ProfessionalSelectionProps) => {
  const [professionals, setProfessionals] = useState<Professional[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedProfessional, setSelectedProfessional] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string | null>(null);

  const timeSlots: TimeSlot[] = [
    { id: "morning", time: "9:00 AM - 12:00 PM", available: true },
    { id: "afternoon", time: "12:00 PM - 4:00 PM", available: true, price: 50 },
    { id: "evening", time: "4:00 PM - 8:00 PM", available: false },
  ];

  useEffect(() => {
    async function fetchProfessionals() {
      const { data, error } = await supabase
        .from('professionals')
        .select('*')
        .eq('is_available', true);

      if (data) {
        setProfessionals(data.map(p => ({
          ...p,
          rating: Number(p.rating) // Ensure it's a number
        })));
      }
      setLoading(false);
    }
    fetchProfessionals();
  }, []);

  const handleConfirmBooking = () => {
    if (selectedProfessional && selectedDate && selectedTimeSlot) {
      onSelect(selectedProfessional, selectedDate, selectedTimeSlot);
    }
  };

  if (loading) {
    return <div className="space-y-4">
      <Skeleton className="h-48 w-full" />
      <Skeleton className="h-48 w-full" />
    </div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold mb-4">Select a Professional</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {professionals.map((professional) => (
            <Card
              key={professional.id}
              className={`cursor-pointer transition-all hover:shadow-md ${selectedProfessional === professional.id ? 'ring-2 ring-blue-500' : ''
                }`}
              onClick={() => setSelectedProfessional(professional.id)}
            >
              <CardContent className="p-4">
                <div className="flex items-start space-x-3">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={professional.image} alt={professional.name} />
                    <AvatarFallback>{professional.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium">{professional.name}</h4>
                      {professional.is_available && (
                        <Badge className="bg-green-100 text-green-800">Available</Badge>
                      )}
                    </div>
                    <div className="flex items-center space-x-1 mt-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{professional.rating}</span>
                      <span className="text-sm text-gray-500">({professional.reviews} reviews)</span>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">{professional.experience}</p>
                    <div className="flex items-center text-sm text-gray-500 mt-1">
                      <MapPin className="h-3 w-3 mr-1" />
                      {professional.distance} away
                    </div>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {professional.expertise.slice(0, 2).map((skill) => (
                        <Badge key={skill} variant="outline" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {selectedProfessional && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Calendar className="h-5 w-5 mr-2" />
                Select Date
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={setSelectedDate}
                disabled={(date) => date < new Date()}
                className="rounded-md border"
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Clock className="h-5 w-5 mr-2" />
                Select Time Slot
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {timeSlots.map((slot) => (
                  <div
                    key={slot.id}
                    className={`p-3 border rounded-lg cursor-pointer transition-all ${selectedTimeSlot === slot.id ? 'border-blue-500 bg-blue-50' : 'border-gray-200'
                      } ${!slot.available ? 'opacity-50 cursor-not-allowed' : 'hover:border-gray-300'}`}
                    onClick={() => slot.available && setSelectedTimeSlot(slot.id)}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{slot.time}</span>
                      {slot.price && (
                        <Badge variant="outline">+₹{slot.price}</Badge>
                      )}
                    </div>
                    <div className="flex items-center mt-1">
                      {slot.available ? (
                        <CheckCircle className="h-4 w-4 text-green-500 mr-1" />
                      ) : (
                        <Clock className="h-4 w-4 text-gray-400 mr-1" />
                      )}
                      <span className="text-sm text-gray-600">
                        {slot.available ? 'Available' : 'Booked'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {selectedProfessional && selectedDate && selectedTimeSlot && (
        <Card className="bg-green-50 border-green-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium text-green-800">Booking Summary</h4>
                <p className="text-sm text-green-600">
                  {professionals.find(p => p.id === selectedProfessional)?.name} on{' '}
                  {format(selectedDate, 'MMMM d, yyyy')} at{' '}
                  {timeSlots.find(t => t.id === selectedTimeSlot)?.time}
                </p>
              </div>
              <Button onClick={handleConfirmBooking} className="bg-green-600 hover:bg-green-700">
                Confirm Booking
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default ProfessionalSelection;
