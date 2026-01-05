import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { format } from "date-fns";
import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Booking } from "@/types/db";
import AdminSidebar from "@/components/admin/AdminSidebar";
import CreateBookingDialog from "@/components/admin/CreateBookingDialog";

export default function AdminPortal() {
    const location = useLocation();
    const { toast } = useToast();
    const [adminUser, setAdminUser] = useState<{ name: string; initial: string; role: string }>({ name: "Admin", initial: "AD", role: "admin" });

    useEffect(() => {
        supabase.auth.getUser().then(async ({ data }) => {
            if (data.user) {
                const name = data.user.email?.split('@')[0].toUpperCase().slice(0, 10) || "Admin";

                // Fetch Role
                const { data: roleData } = await supabase.from('user_roles').select('role').eq('user_id', data.user.id).single();

                setAdminUser({
                    name: name === "LINGAMGUNTAMANOHAR" ? "Manohar" : name,
                    initial: name.charAt(0),
                    role: roleData?.role || 'admin'
                });
            }
        });
    }, []);

    useEffect(() => {
        // Real-time notifications for new bookings
        const channel = supabase
            .channel('admin_global_notifications')
            .on(
                'postgres_changes',
                { event: 'INSERT', schema: 'public', table: 'bookings' },
                (payload) => {
                    const newBooking = payload.new as Booking;
                    toast({
                        title: "New Booking Received!",
                        description: `${newBooking.customer_name} booked for ${newBooking.service_items?.[0]?.name || 'Service'}.`,
                        className: "bg-slate-900 text-white border-slate-800",
                    });
                }
            )
            .subscribe();

        return () => {
            supabase.removeChannel(channel);
        };
    }, [toast]);

    // Derived title based on path
    const getPageTitle = () => {
        const path = location.pathname;
        if (path.includes('dashboard')) return 'Business Overview';
        if (path.includes('kanban')) return 'Job Board';
        if (path.includes('bookings')) return 'Manage Bookings';
        if (path.includes('finance')) return 'Financial Hub';
        if (path.includes('customers')) return 'Customer CRM';
        if (path.includes('inventory')) return 'Parts Inventory';
        if (path.includes('technicians')) return 'Field Partners';
        if (path.includes('rates')) return 'Service Rate Cards';
        if (path.includes('settings')) return 'System Settings';
        if (path.includes('marketing')) return 'Marketing Hub';
        if (path.includes('staff')) return 'Staff Management';
        return 'Admin Portal';
    };

    return (
        <div className="flex h-screen bg-slate-50 overflow-hidden font-sans">
            {/* Sidebar Navigation */}
            <AdminSidebar />

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">

                {/* Header */}
                <header className="bg-white border-b px-8 py-4 flex justify-between items-center shadow-sm flex-shrink-0 z-10">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900 capitalize">
                            {getPageTitle()}
                        </h1>
                        <p className="text-xs text-slate-500 font-medium">
                            {format(new Date(), 'EEEE, dd MMMM yyyy')}
                        </p>
                    </div>
                    <div className="flex items-center gap-4">
                        <CreateBookingDialog onBookingCreated={() => window.location.reload()} />
                        <Button variant="outline" size="sm" onClick={() => window.location.reload()} className="gap-2 bg-slate-50">
                            <RotateCcw className="w-4 h-4" />
                            <span className="hidden sm:inline">Refresh Page</span>
                        </Button>
                        <div className="flex items-center gap-3 pl-4 border-l">
                            <div className="text-right hidden md:block">
                                <p className="text-sm font-bold text-slate-900">{adminUser.name}</p>
                                <p className="text-[10px] text-slate-500 capitalize">{adminUser.role.replace('_', ' ')}</p>
                            </div>
                            <div className={`w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-xs ring-2 ring-slate-100 uppercase
                                ${adminUser.role === 'admin' ? 'bg-slate-900' : adminUser.role === 'receptionist' ? 'bg-pink-600' : 'bg-blue-600'}`}>
                                {adminUser.initial}
                            </div>
                        </div>
                    </div>
                </header>

                {/* Scrollable Content */}
                <main className="flex-1 overflow-auto p-4 md:p-8">
                    <div className="max-w-7xl mx-auto">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
}
