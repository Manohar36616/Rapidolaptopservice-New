import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Booking } from "@/types/db";
import AdminOverview from "@/components/admin/AdminOverview";
import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AdminOverviewPage() {
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [inventory, setInventory] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchBookings = async () => {
        setLoading(true);
        const { data } = await supabase.from('bookings').select('*').order('created_at', { ascending: false });
        if (data) setBookings(data as Booking[]);

        const { data: items } = await supabase.from('inventory_items' as any).select('*');
        if (items) setInventory(items);
        setLoading(false);
    };

    useEffect(() => {
        fetchBookings();
    }, []);

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold text-slate-800">Business Overview</h2>
                <Button variant="outline" size="sm" onClick={fetchBookings} className="gap-2 bg-slate-50">
                    <RotateCcw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} /> Sync
                </Button>
            </div>
            <AdminOverview bookings={bookings} inventoryItems={inventory} />
        </div>
    );
}
