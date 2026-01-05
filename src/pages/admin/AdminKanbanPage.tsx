import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Booking } from "@/types/db";
import BookingKanban from "@/components/admin/BookingKanban";
import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AdminKanbanPage() {
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchBookings = async () => {
        setLoading(true);
        const { data } = await supabase.from('bookings').select('*');
        if (data) setBookings(data as Booking[]);
        setLoading(false);
    };

    useEffect(() => {
        fetchBookings();
    }, []);

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold text-slate-800">Job Board</h2>
                <Button variant="outline" size="sm" onClick={fetchBookings} className="gap-2 bg-slate-50">
                    <RotateCcw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} /> Sync
                </Button>
            </div>
            <BookingKanban bookings={bookings} onManageClick={(b) => console.log("Manage", b)} />
        </div>
    );
}
