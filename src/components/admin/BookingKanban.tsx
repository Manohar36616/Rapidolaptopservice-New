import { Booking } from "@/types/db";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { MapPin, Clock, MoreVertical, Calendar } from "lucide-react";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";

interface BookingKanbanProps {
    bookings: Booking[];
    onManageClick: (booking: Booking) => void;
}

const COLUMNS = [
    { id: 'BOOKED', label: 'Incoming', color: 'bg-amber-50 border-amber-100' },
    { id: 'ASSIGNED', label: 'Assigned', color: 'bg-blue-50 border-blue-100' },
    { id: 'IN_PROGRESS', label: 'In Progress', color: 'bg-indigo-50 border-indigo-100' },
    { id: 'COMPLETED', label: 'Completed', color: 'bg-emerald-50 border-emerald-100' }
];

export default function BookingKanban({ bookings, onManageClick }: BookingKanbanProps) {
    const getColumnBookings = (status: string) => {
        if (status === 'COMPLETED') {
            return bookings.filter(b => ['COMPLETED', 'CANCELLED'].includes(b.status));
        }
        return bookings.filter(b => b.status === status);
    };

    return (
        <div className="flex gap-6 overflow-x-auto pb-6 h-[calc(100vh-200px)]">
            {COLUMNS.map(col => (
                <div key={col.id} className="min-w-[320px] max-w-[320px] flex flex-col h-full rounded-2xl bg-white border shadow-sm">
                    {/* Column Header */}
                    <div className={`p-4 border-b flex justify-between items-center rounded-t-2xl ${col.color}`}>
                        <h3 className="font-bold text-slate-800">{col.label}</h3>
                        <Badge variant="outline" className="bg-white/50 text-slate-700 border-none shadow-sm">
                            {getColumnBookings(col.id).length}
                        </Badge>
                    </div>

                    {/* Draggable Area (Scrollable) */}
                    <ScrollArea className="flex-1 p-3 bg-slate-50/50">
                        <div className="space-y-3">
                            {getColumnBookings(col.id).map(booking => (
                                <div
                                    key={booking.id}
                                    onClick={() => onManageClick(booking)}
                                    className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm cursor-pointer hover:shadow-md hover:border-blue-200 connection-transform transition-all group"
                                >
                                    <div className="flex justify-between items-start mb-3">
                                        <Badge variant="secondary" className="text-[10px] font-mono text-slate-500">
                                            {booking.job_id || booking.job_code}
                                        </Badge>
                                        <Button variant="ghost" size="icon" className="h-6 w-6 -mr-2 text-slate-300 group-hover:text-slate-600">
                                            <MoreVertical className="w-3 h-3" />
                                        </Button>
                                    </div>

                                    <h4 className="font-bold text-slate-900 mb-1">
                                        {booking.issue || booking.service_items[0]?.name || "Repair"}
                                    </h4>

                                    <div className="space-y-1.5 mb-4">
                                        <div className="flex items-center gap-2 text-xs text-slate-500">
                                            <Calendar className="w-3 h-3" />
                                            <span>{booking.booking_date ? format(new Date(booking.booking_date), 'dd MMM') : 'No Date'}</span>
                                            <span>•</span>
                                            <Clock className="w-3 h-3" />
                                            <span>{booking.time_slot}</span>
                                        </div>
                                        <div className="flex items-start gap-2 text-xs text-slate-500 line-clamp-1">
                                            <MapPin className="w-3 h-3 mt-0.5 flex-shrink-0" />
                                            <span className="truncate">{booking.customer_address}</span>
                                        </div>
                                    </div>

                                    {/* Footer: Price + Assignee */}
                                    <div className="flex justify-between items-center pt-3 border-t border-slate-50">
                                        <span className="font-bold text-slate-900 text-sm">
                                            ₹{['IN_PROGRESS', 'COMPLETED', 'CANCELLED'].includes(booking.status) ? (booking.total_amount || booking.estimated_price) : (booking.service_fee || 49)}
                                        </span>
                                        {booking.professional_name ? (
                                            <div className="flex items-center gap-1.5">
                                                <span className="text-[10px] font-medium text-slate-500 max-w-[80px] truncate">{booking.professional_name}</span>
                                                <Avatar className="w-5 h-5">
                                                    <AvatarFallback className="text-[9px] bg-blue-100 text-blue-700">
                                                        {booking.professional_name[0]}
                                                    </AvatarFallback>
                                                </Avatar>
                                            </div>
                                        ) : (
                                            <span className="text-[10px] font-bold text-amber-600 bg-amber-50 px-2 py-1 rounded">
                                                Unassigned
                                            </span>
                                        )}
                                    </div>
                                </div>
                            ))}
                            {getColumnBookings(col.id).length === 0 && (
                                <div className="text-center py-8 opacity-50 text-xs text-slate-400">
                                    No bookings
                                </div>
                            )}
                        </div>
                    </ScrollArea>
                </div>
            ))}
        </div>
    );
}
