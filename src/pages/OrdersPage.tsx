import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Booking } from "@/types/db";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Calendar, Clock, MapPin, Package } from "lucide-react";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Skeleton } from "@/components/ui/skeleton";

export default function OrdersPage() {
    const { user } = useAuth();
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchBookings() {
            if (!user) return;

            try {
                const { data, error } = await supabase
                    .from('bookings')
                    .select('*')
                    .eq('user_id', user.id)
                    .order('created_at', { ascending: false });

                if (error) throw error;
                setBookings(data || []);
            } catch (err) {
                console.error("Error fetching bookings:", err);
            } finally {
                setLoading(false);
            }
        }

        fetchBookings();
    }, [user]);

    if (loading) {
        return (
            <div className="container mx-auto px-4 pt-24 pb-12">
                <h1 className="text-3xl font-bold mb-8">My Bookings</h1>
                <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                        <Skeleton key={i} className="h-48 w-full rounded-lg" />
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 pt-24 pb-12">
            <h1 className="text-3xl font-bold mb-8">My Bookings</h1>

            {bookings.length === 0 ? (
                <div className="text-center py-12 bg-gray-50 rounded-lg">
                    <Package className="h-16 w-16 mx-auto text-gray-400 mb-4" />
                    <h2 className="text-xl font-medium mb-2">No bookings yet</h2>
                    <p className="text-gray-600 mb-6">You haven't booked any services yet.</p>
                    <Link to="/services">
                        <Button>Browse Services</Button>
                    </Link>
                </div>
            ) : (
                <div className="grid gap-6">
                    {bookings.map((booking) => (
                        <Card key={booking.id} className="overflow-hidden">
                            <CardHeader className="bg-gray-50 border-b p-4 flex flex-row items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <Badge variant={booking.status === 'completed' ? 'default' : 'secondary'}
                                        className={
                                            booking.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                                                booking.status === 'pending' ? 'bg-yellow-100 text-yellow-800' : ''
                                        }>
                                        {booking.status.toUpperCase()}
                                    </Badge>
                                    <span className="text-sm text-gray-500">Job Code: {booking.job_code}</span>
                                </div>
                                <span className="font-semibold">₹{booking.total_amount}</span>
                            </CardHeader>
                            <CardContent className="p-6">
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div>
                                        <h3 className="font-medium mb-3">Service Details</h3>
                                        <div className="space-y-2">
                                            {booking.service_items.map((item: any, idx: number) => (
                                                <div key={idx} className="flex justify-between text-sm">
                                                    <span>{item.name} x {item.quantity}</span>
                                                    <span className="text-gray-600">₹{item.price * item.quantity}</span>
                                                </div>
                                            ))}
                                        </div>
                                        <Separator className="my-3" />
                                        <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                                            <Calendar className="h-4 w-4" />
                                            {booking.booking_date && format(new Date(booking.booking_date), 'PPP')}
                                        </div>
                                        <div className="flex items-center gap-2 text-sm text-gray-600">
                                            <Clock className="h-4 w-4" />
                                            {booking.time_slot}
                                        </div>
                                    </div>
                                    <div className="md:border-l pl-0 md:pl-6">
                                        <h3 className="font-medium mb-3">Professional & Address</h3>
                                        {booking.professional_name && (
                                            <p className="text-sm mb-3">
                                                <span className="text-gray-500">Professional:</span> {booking.professional_name}
                                            </p>
                                        )}
                                        <div className="flex items-start gap-2 text-sm text-gray-600">
                                            <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                                            <p>{booking.customer_address}</p>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
}
