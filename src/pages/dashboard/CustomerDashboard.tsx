import { useEffect, useState } from "react";
import DashboardSkeleton from "@/components/DashboardSkeleton";
import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Booking, Technician } from "@/types/db";
// professionals import removed to avoid confusion
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
    Calendar,
    Clock,
    MapPin,
    User,
    Phone,
    CheckCircle2,
    Circle,
    Package,
    ChevronRight,
    ExternalLink,
    AlertCircle,
    Key,
    Ban,
    HelpCircle
} from "lucide-react";
import { format } from "date-fns";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";
import ReviewDialog from "@/components/ReviewDialog";
const STATUS_STEPS = [
    { key: "BOOKED", label: "Booked", icon: Circle },
    { key: "ASSIGNED", label: "Assigned", icon: User },
    { key: "IN_PROGRESS", label: "Repairing", icon: Clock },
    { key: "COMPLETED", label: "Fixed", icon: CheckCircle2 },
];

export default function CustomerDashboard() {
    const { user } = useAuth();
    // Use an extended type for local state to include the joined technician data
    const [bookings, setBookings] = useState<(Booking & { technician?: Technician })[]>([]);
    const [loading, setLoading] = useState(true);
    const [bookingToCancel, setBookingToCancel] = useState<Booking | null>(null);
    const [reviewBookingId, setReviewBookingId] = useState<string | null>(null);
    const { toast } = useToast();

    const fetchBookings = async () => {
        if (!user) return;
        try {
            const { data, error } = await supabase
                .from('bookings')
                .select('*, technician:technicians(*)') // Fetch technician details
                .or(`customer_id.eq.${user.id},user_id.eq.${user.id}`)
                .order('created_at', { ascending: false });

            if (error) throw error;
            setBookings((data as any) || []);
        } catch (err) {
            console.error("Error fetching bookings:", err);
        } finally {
            setLoading(false);
        }
    };

    const handleCancelBooking = async () => {
        if (!bookingToCancel) return;

        try {
            const { error } = await supabase
                .from('bookings')
                .update({ status: 'CANCELLED' })
                .eq('id', bookingToCancel.id);

            if (error) throw error;

            toast({
                title: "Booking Cancelled",
                description: "Your booking has been successfully cancelled.",
                className: "bg-rose-50 border-rose-200 text-rose-800"
            });
            fetchBookings();
        } catch (error) {
            console.error("Error cancelling booking:", error);
            toast({
                title: "Cancellation Failed",
                description: "There was an error cancelling your booking. Please try again.",
                variant: "destructive"
            });
        } finally {
            setBookingToCancel(null);
        }
    };

    useEffect(() => {
        if (!user) return;
        fetchBookings();

        // Real-time subscription
        const channel = supabase
            .channel('customer-bookings')
            .on(
                'postgres_changes',
                {
                    event: '*',
                    schema: 'public',
                    table: 'bookings',
                },
                (payload) => {
                    if (payload.new && ((payload.new as any).customer_id === user.id || (payload.new as any).user_id === user.id)) {
                        setBookings(prev => {
                            const exists = prev.find(b => b.id === (payload.new as any).id);
                            if (exists) {
                                return prev.map(b => b.id === (payload.new as any).id ? (payload.new as any) : b);
                            }
                            return [payload.new as any, ...prev];
                        });
                    }
                }
            )
            .subscribe();

        return () => {
            supabase.removeChannel(channel);
        };
    }, [user]);

    if (loading) {
        return <DashboardSkeleton />;
    }

    const activeBooking = bookings.find(b => !['COMPLETED', 'CANCELLED'].includes(b.status));
    const pastBookings = bookings.filter(b => ['COMPLETED', 'CANCELLED'].includes(b.status));

    const getStatusIndex = (status: string) => {
        return STATUS_STEPS.findIndex(step => step.key === status);
    };

    const assignedTech = activeBooking?.technician;

    return (
        <div className="container mx-auto px-4 pt-24 pb-12 max-w-4xl">
            <h1 className="text-3xl font-bold mb-8 text-slate-900">My Bookings</h1>

            {/* Active Booking */}
            {activeBooking ? (
                <Card className="border-2 border-blue-500 shadow-lg overflow-hidden mb-12">
                    <CardHeader className="bg-blue-50/50 border-b border-blue-100 p-4 md:p-6 flex flex-row items-center justify-between">
                        <div>
                            <CardTitle className="text-blue-900 text-lg md:text-xl">
                                Job ID: {activeBooking.job_id || activeBooking.job_code}
                            </CardTitle>
                            <p className="text-sm text-blue-600 font-medium">
                                {activeBooking.service_items?.[0]?.name || "Laptop Repair Service"}
                            </p>
                        </div>
                        <Badge className="bg-blue-600 hover:bg-blue-700 whitespace-nowrap">
                            {activeBooking.status.replace('-', ' ').toUpperCase()}
                        </Badge>
                    </CardHeader>
                    <CardContent className="p-0">
                        {/* Status Timeline */}
                        <div className="p-4 md:p-8 bg-white overflow-x-auto">
                            <div className="flex justify-between items-start min-w-[300px] md:min-w-[500px]">
                                {STATUS_STEPS.map((step, index) => {
                                    const currentIndex = getStatusIndex(activeBooking.status);
                                    const isCompleted = index < currentIndex || activeBooking.status === 'COMPLETED';
                                    const isCurrent = index === currentIndex;

                                    return (
                                        <div key={step.key} className="flex flex-col items-center flex-1 relative">
                                            {/* Connecting Line */}
                                            {index < STATUS_STEPS.length - 1 && (
                                                <div className={`absolute top-4 left-[50%] right-[-50%] h-1 ${isCompleted ? 'bg-green-500' : 'bg-slate-200'}`} />
                                            )}
                                            <div
                                                className={`z-10 w-8 h-8 rounded-full flex items-center justify-center mb-2 transition-all ${isCompleted ? 'bg-green-500 text-white' :
                                                    isCurrent ? 'bg-blue-600 text-white shadow-lg shadow-blue-200 ring-4 ring-blue-100' :
                                                        'bg-slate-100 text-slate-400'}`}
                                            >
                                                {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : <step.icon className="w-4 h-4" />}
                                            </div>
                                            <span className={`text-[10px] md:text-xs font-bold uppercase tracking-wider text-center ${isCompleted ? 'text-green-600' :
                                                isCurrent ? 'text-blue-700' :
                                                    'text-slate-400'}`}
                                            >
                                                {step.label}
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        <Separator />

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-100">
                            {/* Technician Info */}
                            <div className="p-4 md:p-6">
                                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Technician</h3>
                                {assignedTech ? (
                                    <div className="flex items-center gap-3">
                                        <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center border border-blue-100 overflow-hidden">
                                            {assignedTech.photo_url ? (
                                                <img src={assignedTech.photo_url} alt={assignedTech.name} className="w-full h-full object-cover" />
                                            ) : (
                                                <User className="w-6 h-6 text-blue-600" />
                                            )}
                                        </div>
                                        <div>
                                            <p className="font-bold text-slate-900">{assignedTech.name}</p>
                                            <div className="flex items-center gap-1 text-blue-600 text-sm font-medium">
                                                <Phone className="w-3 h-3" />
                                                <a href={`tel:${assignedTech.phone}`}>{assignedTech.phone}</a>
                                            </div>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="flex items-center gap-3 text-amber-600 bg-amber-50/50 p-3 rounded-lg border border-amber-100">
                                        <AlertCircle className="w-5 h-5 flex-shrink-0 animate-pulse" />
                                        <p className="text-xs font-medium">Matching with a nearby expert...</p>
                                    </div>
                                )}
                            </div>

                            {/* Booking Details */}
                            <div className="p-4 md:p-6">
                                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Details</h3>
                                <div className="space-y-2 text-sm text-slate-700">
                                    <div className="flex items-center gap-2">
                                        <Calendar className="w-4 h-4 text-slate-400" />
                                        <span>{activeBooking.booking_date && format(new Date(activeBooking.booking_date), 'dd MMM yyyy')}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Clock className="w-4 h-4 text-slate-400" />
                                        <span>{activeBooking.time_slot}</span>
                                    </div>
                                    <div className="flex items-start gap-2">
                                        <MapPin className="w-4 h-4 text-slate-400 flex-shrink-0 mt-0.5" />
                                        <span>{activeBooking.customer_address}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Package className="w-4 h-4 text-slate-400" />
                                        <span>{activeBooking.service_items?.length || 0} Service Item(s)</span>
                                    </div>
                                    {activeBooking.job_start_code && (
                                        <div className="flex items-center gap-2 text-blue-600 bg-blue-50 p-2 rounded-md mt-2">
                                            <Key className="w-4 h-4" />
                                            <span className="font-bold">Start Code: {activeBooking.job_start_code}</span>
                                        </div>
                                    )}
                                </div>

                                {/* Pickup & Device Details (Added) */}
                                {(activeBooking.is_pickup || activeBooking.pickup_photo_url) && (
                                    <div className="mt-6 pt-6 border-t border-dashed border-slate-200">
                                        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Pickup Verification</h3>
                                        <div className="space-y-4">
                                            <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                                                <p className="text-[10px] uppercase font-bold text-slate-500 mb-1">Device Handover</p>
                                                <p className="font-bold text-slate-800 text-sm">{activeBooking.laptop_model || "Laptop Device"}</p>
                                                <p className="font-mono text-xs text-slate-500">SN: {activeBooking.laptop_serial || "N/A"}</p>
                                            </div>

                                            {/* Partner Proof Photo - Visible ONLY if Active */}
                                            {activeBooking.pickup_photo_url && activeBooking.status !== 'COMPLETED' ? (
                                                <div>
                                                    <div className="flex items-center justify-between mb-2">
                                                        <p className="text-[10px] uppercase font-bold text-slate-400">Validated By</p>
                                                        <Badge variant="outline" className="text-[9px] bg-emerald-50 text-emerald-600 border-emerald-100 h-5">Verified</Badge>
                                                    </div>
                                                    <div className="relative group rounded-xl overflow-hidden border border-slate-200">
                                                        <div className="aspect-video bg-slate-100 relative">
                                                            <img
                                                                src={activeBooking.pickup_photo_url}
                                                                alt="Pickup Proof"
                                                                className="w-full h-full object-cover"
                                                            />
                                                            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                                                <Button size="sm" variant="secondary" className="h-8 text-xs font-bold" onClick={() => window.open(activeBooking.pickup_photo_url, '_blank')}>View Full Photo</Button>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <p className="text-[10px] text-amber-600 mt-2 flex items-start gap-1.5 leading-tight">
                                                        <Clock className="w-3 h-3 flex-shrink-0 mt-0.5" />
                                                        For privacy, this photo will disappear once the job is completed.
                                                    </p>
                                                </div>
                                            ) : activeBooking.status === 'COMPLETED' && activeBooking.pickup_photo_url && (
                                                <div className="p-3 bg-slate-50 border border-dashed border-slate-200 rounded-lg text-center">
                                                    <User className="w-8 h-8 mx-auto text-slate-300 mb-1" />
                                                    <p className="text-[10px] text-slate-400 font-medium">Pickup verification photo archived for privacy.</p>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Actions */}
                            <div className="p-4 md:p-6 flex flex-col justify-between items-start md:items-end">
                                <div className="text-right mb-4 md:mb-0">
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">
                                        {['BOOKED', 'ASSIGNED'].includes(activeBooking.status) ? "Service Call Fee" :
                                            activeBooking.status === 'IN_PROGRESS' ? "Repair Estimate" :
                                                "Final Invoice"}
                                    </p>
                                    <div className="flex flex-col items-end">
                                        <p className="text-2xl font-bold text-slate-900">
                                            {['BOOKED', 'ASSIGNED'].includes(activeBooking.status) ? (
                                                activeBooking.total_amount > 0 ? `₹${activeBooking.total_amount}` : `₹${activeBooking.service_fee || 49}`
                                            ) : (
                                                (activeBooking.total_amount || activeBooking.estimated_price) ?
                                                    `₹${activeBooking.total_amount || activeBooking.estimated_price}` : "Pending"
                                            )}
                                        </p>
                                        {['BOOKED', 'ASSIGNED'].includes(activeBooking.status) && (
                                            <span className="text-[10px] text-slate-500 font-medium">*Final cost estimated on visit</span>
                                        )}
                                        {activeBooking.status === 'IN_PROGRESS' && (
                                            <span className="text-[10px] text-amber-600 font-medium">*Subject to final approval</span>
                                        )}
                                        {activeBooking.status === 'COMPLETED' && (
                                            <Button
                                                variant="link"
                                                className="h-auto p-0 text-amber-600 font-bold text-xs"
                                                onClick={() => setReviewBookingId(activeBooking.id)}
                                            >
                                                Rate Service ★
                                            </Button>
                                        )}
                                    </div>
                                </div>
                                <div className="space-y-2 w-full md:w-auto">
                                    <Button variant="outline" className="w-full justify-between group hidden md:flex">
                                        View Details <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                                    </Button>

                                    {activeBooking.status === 'BOOKED' && (
                                        <Button
                                            variant="ghost"
                                            className="w-full text-rose-600 hover:text-rose-700 hover:bg-rose-50 h-9 text-xs"
                                            onClick={() => setBookingToCancel(activeBooking)}
                                        >
                                            <Ban className="w-3 h-3 mr-2" /> Cancel Booking
                                        </Button>
                                    )}

                                    <Button variant="ghost" className="w-full text-blue-600 hover:text-blue-700 hover:bg-blue-50 h-9 text-xs">
                                        <HelpCircle className="w-3 h-3 mr-2" /> Need Help?
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            ) : (
                <Card className="mb-12 bg-slate-50 border-dashed">
                    <CardContent className="py-10 text-center">
                        <Package className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                        <h3 className="text-lg font-bold text-slate-900 mb-2">No active bookings</h3>
                        <p className="text-slate-500 mb-6">Need expert help with your laptop?</p>
                        <Button className="bg-slate-900 hover:bg-slate-800 px-8">Book a Repair</Button>
                    </CardContent>
                </Card>
            )}

            {/* Past Bookings */}
            <h2 className="text-2xl font-bold mt-12 mb-6 text-slate-900">Past Bookings</h2>
            {pastBookings.length === 0 ? (
                <div className="text-center py-8 border border-dashed border-slate-200 rounded-lg text-slate-500">
                    <p className="text-lg font-medium mb-2">No past bookings.</p>
                    <p className="text-sm">Completed and cancelled bookings will appear here.</p>
                </div>
            ) : (
                <Accordion type="single" collapsible className="w-full space-y-3">
                    {pastBookings.map((booking) => (
                        <AccordionItem key={booking.id} value={booking.id} className="border rounded-xl bg-white px-4 overflow-hidden shadow-sm">
                            <AccordionTrigger className="flex items-center justify-between p-4 hover:bg-slate-50 transition-colors">
                                <div className="flex items-center gap-4">
                                    <div className={`p-2 rounded-lg ${booking.status === 'COMPLETED' ? 'bg-green-50' : 'bg-slate-50'}`}>
                                        <CheckCircle2 className={`w-5 h-5 ${booking.status === 'COMPLETED' ? 'text-green-600' : 'text-slate-400'}`} />
                                    </div>
                                    <div>
                                        <p className="font-bold text-slate-900">
                                            {booking.service_items?.[0]?.name || "Laptop Repair"}
                                        </p>
                                        <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                                            {booking.booking_date && format(new Date(booking.booking_date), 'dd MMM yyyy')} • Job: {booking.job_code}
                                        </p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="font-bold text-slate-900">₹{booking.total_amount}</p>
                                    <Badge
                                        variant="outline"
                                        className={`text-[10px] h-5 ${booking.status === 'COMPLETED' ? 'text-green-600 bg-green-50 border-green-100' : 'text-slate-500 bg-slate-50'}`}
                                    >
                                        {booking.status.toUpperCase()}
                                    </Badge>
                                </div>
                            </AccordionTrigger>
                            <AccordionContent className="pb-6">
                                <Separator className="mb-4" />
                                <div className="grid md:grid-cols-2 gap-8 px-2">
                                    <div className="space-y-4">
                                        <div>
                                            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Service Details</h4>
                                            <div className="space-y-2">
                                                {booking.service_items.map((item: any, idx: number) => (
                                                    <div key={idx} className="flex justify-between items-center text-sm">
                                                        <span className="text-slate-600">{item.name}</span>
                                                        <span className="font-bold text-slate-900">₹{item.price}</span>
                                                    </div>
                                                ))}
                                                <div className="flex justify-between items-center text-sm pt-2 border-t">
                                                    <span className="font-bold text-slate-900">Total Paid</span>
                                                    <span className="font-bold text-slate-900 text-lg">₹{booking.total_amount}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="space-y-4">
                                            <div>
                                                <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Completed By</h4>
                                                <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
                                                    <User className="w-4 h-4 text-slate-400" />
                                                    {booking.professional_name || "Assigned Technician"}
                                                </div>
                                            </div>
                                            <div>
                                                <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Address</h4>
                                                <div className="flex items-start gap-2 text-sm font-medium text-slate-600">
                                                    <MapPin className="w-4 h-4 text-slate-400 mt-0.5 flex-shrink-0" />
                                                    <p>{booking.customer_address}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="mt-6 flex justify-end">
                                        <Button variant="ghost" size="sm" className="text-blue-600 gap-1 hover:bg-blue-50">
                                            <ExternalLink className="w-3 h-3" /> Download Invoice
                                        </Button>
                                    </div>
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            )}


            <AlertDialog open={!!bookingToCancel} onOpenChange={(open) => !open && setBookingToCancel(null)}>
                <AlertDialogContent className="rounded-2xl">
                    <AlertDialogHeader>
                        <AlertDialogTitle>Cancel Booking?</AlertDialogTitle>
                        <AlertDialogDescription>
                            Are you sure you want to cancel this booking? This action cannot be undone.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel className="rounded-xl mt-2 sm:mt-0">Keep Booking</AlertDialogCancel>
                        <AlertDialogAction
                            onClick={handleCancelBooking}
                            className="bg-rose-600 hover:bg-rose-700 text-white rounded-xl"
                        >
                            Yes, Cancel It
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>

            {
                reviewBookingId && (
                    <ReviewDialog
                        isOpen={!!reviewBookingId}
                        onClose={() => setReviewBookingId(null)}
                        bookingId={reviewBookingId}
                        onReviewSubmitted={() => {
                            // Optional: Refresh bookings or show state change
                            setReviewBookingId(null);
                        }}
                    />
                )
            }
        </div >
    );
}
