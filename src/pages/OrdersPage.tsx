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
    const [parts, setParts] = useState<{ [key: string]: any[] }>({});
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
                setBookings((data || []) as Booking[]);

                // Fetch parts for all bookings
                if (data && data.length > 0) {
                    const bookingIds = data.map(b => b.id);
                    const { data: partsData, error: partsError } = await supabase
                        .from('booking_parts' as any)
                        .select('*, part:inventory_items(*)')
                        .in('booking_id', bookingIds);

                    if (!partsError && partsData) {
                        const partsMap: { [key: string]: any[] } = {};
                        (partsData as any[]).forEach(p => {
                            if (!partsMap[p.booking_id]) partsMap[p.booking_id] = [];
                            partsMap[p.booking_id].push(p);
                        });
                        setParts(partsMap);
                    }
                }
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
                                    <Badge variant={booking.status === 'COMPLETED' ? 'default' : 'secondary'}
                                        className={
                                            booking.status === 'ASSIGNED' ? 'bg-blue-100 text-blue-800' :
                                                booking.status === 'BOOKED' ? 'bg-amber-100 text-amber-800' :
                                                    booking.status === 'IN_PROGRESS' ? 'bg-indigo-100 text-indigo-800' : ''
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
                                                    <span className="text-gray-700 font-medium">{item.name} x {item.quantity}</span>
                                                    <span className="text-gray-600">₹{item.price * item.quantity}</span>
                                                </div>
                                            ))}

                                            {parts[booking.id]?.map((part, idx) => (
                                                <div key={idx} className="flex justify-between text-sm italic">
                                                    <span className="text-slate-500 flex items-center gap-1">
                                                        <Package className="h-3 w-3" />
                                                        {part.name_override || part.part?.name || "Spare/Service"}
                                                    </span>
                                                    <span className="text-slate-500">₹{part.total_price}</span>
                                                </div>
                                            ))}

                                            <div className="flex justify-between text-sm border-t pt-2 mt-2">
                                                <span className="font-bold">Booking Subtotal</span>
                                                <span className="font-bold">₹{booking.total_amount}</span>
                                            </div>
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
                                        <div className="flex items-start gap-2 text-sm text-gray-600 mb-4">
                                            <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                                            <p>{booking.customer_address}</p>
                                        </div>

                                        {booking.is_pickup && (
                                            <div className="bg-indigo-50 border border-indigo-100 rounded-lg p-3">
                                                <p className="text-[10px] uppercase font-bold text-indigo-600 mb-1">Pickup Receipt</p>
                                                <p className="text-sm font-bold text-slate-800">{booking.laptop_model}</p>
                                                <p className="text-xs text-slate-500 font-mono">SN: {booking.laptop_serial}</p>
                                                {booking.pickup_notes && (
                                                    <p className="text-xs text-slate-600 mt-2 p-2 bg-white/50 rounded border border-indigo-50 italic">
                                                        Notes: {booking.pickup_notes}
                                                    </p>
                                                )}

                                                {/* Partner Proof Photo - Only visible if job is NOT completed */}
                                                {booking.pickup_photo_url && booking.status !== 'COMPLETED' && (
                                                    <div className="mt-3 pt-3 border-t border-indigo-100">
                                                        <p className="text-[10px] uppercase font-bold text-slate-400 mb-2">Pickup Verified By</p>
                                                        <div className="flex items-center gap-3">
                                                            <div className="h-10 w-10 rounded-full overflow-hidden border border-slate-200">
                                                                <img src={booking.pickup_photo_url} alt="Partner" className="h-full w-full object-cover" />
                                                            </div>
                                                            <Button variant="outline" size="sm" className="h-8 text-[10px]" onClick={() => window.open(booking.pickup_photo_url, '_blank')}>
                                                                View Partner Photo
                                                            </Button>
                                                        </div>
                                                        <p className="text-[10px] text-amber-600 mt-2 flex items-center gap-1">
                                                            <Clock className="h-3 w-3" />
                                                            Photo will disappear after job completion
                                                        </p>
                                                    </div>
                                                )}
                                            </div>
                                        )}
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
