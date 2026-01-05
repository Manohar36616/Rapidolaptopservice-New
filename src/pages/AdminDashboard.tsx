import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Booking, Professional } from "@/types/db";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Users, FileText, CalendarCheck, TrendingUp, RefreshCcw, Plus, Search, Filter } from "lucide-react";
import { AssignProfessionalModal } from "@/components/admin/AssignProfessionalModal";
import { ProfessionalCard } from "@/components/admin/ProfessionalCard";
import { Input } from "@/components/ui/input";

export default function AdminDashboard() {
    const { user } = useAuth();
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [professionals, setProfessionals] = useState<Professional[]>([]);
    const [stats, setStats] = useState({ totalRevenue: 0, activeJobs: 0, customers: 0 });
    const [loading, setLoading] = useState(true);
    const [selectedBooking, setSelectedBooking] = useState<{ id: string, name?: string } | null>(null);
    const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
    const [fetching, setFetching] = useState(false); // Added for fetchProfessionals

    useEffect(() => {
        fetchData();
    }, []);

    const fetchProfessionals = async () => {
        setFetching(true);
        const { data, error } = await (supabase as any)
            .from('professionals')
            .select('*')
            .eq('is_available', true);
        setFetching(false);
        return data;
    };

    const toggleAvailability = async (professional: Professional) => {
        const { error } = await (supabase as any)
            .from('professionals')
            .update({ is_available: !professional.is_available })
            .eq('id', professional.id);
        if (error) {
            console.error("Error toggling professional availability:", error);
        } else {
            fetchData(); // Refresh data after update
        }
    };

    const fetchData = async () => {
        setLoading(true);
        try {
            const { data: bookingData } = await supabase
                .from('bookings')
                .select('*')
                .order('created_at', { ascending: false });

            const { data: profData } = await (supabase as any)
                .from('professionals')
                .select('*')
                .order('name');

            if (bookingData) {
                setBookings(bookingData as Booking[]);
                const revenue = bookingData.reduce((acc, curr) => acc + Number(curr.total_amount || 0), 0);
                const active = bookingData.filter(b => b.status === 'in-progress' || b.status === 'pending').length;
                setStats({
                    totalRevenue: revenue,
                    activeJobs: active,
                    customers: new Set(bookingData.map(b => b.customer_phone)).size
                });
            }

            if (profData) {
                setProfessionals(profData as Professional[]);
            }
        } finally {
            setLoading(false);
        }
    };

    const handleAssignClick = (bookingId: string, professionalName?: string) => {
        setSelectedBooking({ id: bookingId, name: professionalName });
        setIsAssignModalOpen(true);
    };

    return (
        <div className="min-h-screen pt-24 pb-12 bg-slate-50/50">
            <div className="container mx-auto px-4 max-w-6xl">
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Admin Console</h1>
                        <p className="text-slate-500 mt-1">Manage your service operations and partners</p>
                    </div>
                    <Button variant="outline" size="sm" onClick={fetchData} disabled={loading} className="gap-2 bg-white shadow-sm hover:bg-slate-50">
                        <RefreshCcw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
                        Refresh Data
                    </Button>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    {[
                        { label: 'Total Revenue', value: `₹${stats.totalRevenue.toLocaleString()}`, icon: TrendingUp, color: 'text-emerald-600', bg: 'bg-emerald-50' },
                        { label: 'Active Jobs', value: stats.activeJobs, icon: CalendarCheck, color: 'text-blue-600', bg: 'bg-blue-50' },
                        { label: 'Unique Customers', value: stats.customers, icon: Users, color: 'text-purple-600', bg: 'bg-purple-50' }
                    ].map((stat, i) => (
                        <Card key={i} className="border-none shadow-sm bg-white/80 backdrop-blur-sm">
                            <CardContent className="p-6 flex items-center">
                                <div className={`p-4 ${stat.bg} rounded-2xl mr-4`}>
                                    <stat.icon className={`h-6 w-6 ${stat.color}`} />
                                </div>
                                <div>
                                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{stat.label}</p>
                                    <h3 className="text-2xl font-bold text-slate-800">{stat.value}</h3>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                <Tabs defaultValue="bookings" className="w-full">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                        <TabsList className="bg-white/50 backdrop-blur-sm border border-slate-200">
                            <TabsTrigger value="bookings" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">Bookings</TabsTrigger>
                            <TabsTrigger value="professionals" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">Professionals</TabsTrigger>
                        </TabsList>

                        <div className="flex gap-2 w-full sm:w-auto">
                            <div className="relative flex-1 sm:w-64">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                                <Input placeholder="Search..." className="pl-9 bg-white/80 border-slate-200 h-9" />
                            </div>
                            <Button variant="outline" size="icon" className="h-9 w-9 bg-white">
                                <Filter className="h-4 w-4 text-slate-600" />
                            </Button>
                        </div>
                    </div>

                    <TabsContent value="bookings">
                        <Card className="border-none shadow-sm overflow-hidden bg-white/80 backdrop-blur-sm">
                            <CardContent className="p-0">
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left">
                                        <thead>
                                            <tr className="border-b border-slate-100 bg-slate-50/50">
                                                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Job / Service</th>
                                                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Customer</th>
                                                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Assignment</th>
                                                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                                                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Amount</th>
                                                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Action</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {bookings.map((booking) => (
                                                <tr key={booking.id} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/50 transition-colors">
                                                    <td className="px-6 py-4">
                                                        <div className="font-semibold text-slate-900 leading-tight">
                                                            {booking.service_items?.[0]?.name || "General Service"}
                                                        </div>
                                                        <div className="text-[10px] text-slate-400 font-mono mt-1">#{booking.job_code}</div>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <div className="text-sm font-medium text-slate-700">{booking.customer_name}</div>
                                                        <div className="text-xs text-slate-400">{booking.customer_phone}</div>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        {booking.professional_name ? (
                                                            <div className="flex items-center gap-2">
                                                                <div className="h-7 w-7 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-[10px] font-bold">
                                                                    {booking.professional_name.charAt(0)}
                                                                </div>
                                                                <span className="text-sm text-slate-600">{booking.professional_name}</span>
                                                            </div>
                                                        ) : (
                                                            <span className="text-xs text-slate-400 italic">Unassigned</span>
                                                        )}
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <Badge
                                                            variant="outline"
                                                            className={`text-[10px] font-bold uppercase ${booking.status === 'completed' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                                                                booking.status === 'confirmed' ? 'bg-blue-50 text-blue-700 border-blue-100' :
                                                                    'bg-amber-50 text-amber-700 border-amber-100'
                                                                }`}
                                                        >
                                                            {booking.status}
                                                        </Badge>
                                                    </td>
                                                    <td className="px-6 py-4 font-bold text-slate-700">₹{booking.total_amount}</td>
                                                    <td className="px-6 py-4">
                                                        <Button
                                                            variant="ghost"
                                                            size="sm"
                                                            className="text-blue-600 hover:text-blue-700 hover:bg-blue-50 h-8 px-3"
                                                            onClick={() => handleAssignClick(booking.id, booking.professional_name)}
                                                        >
                                                            {booking.professional_id ? "Reassign" : "Assign"}
                                                        </Button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="professionals">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-lg font-bold text-slate-800">Field Partners</h2>
                            <Button size="sm" className="gap-2">
                                <Plus className="h-4 w-4" />
                                Add Partner
                            </Button>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {professionals.map((prof) => (
                                <ProfessionalCard
                                    key={prof.id}
                                    professional={prof}
                                    onUpdate={fetchData}
                                />
                            ))}
                        </div>
                    </TabsContent>
                </Tabs>
            </div>

            {selectedBooking && (
                <AssignProfessionalModal
                    isOpen={isAssignModalOpen}
                    onClose={() => setIsAssignModalOpen(false)}
                    bookingId={selectedBooking.id}
                    professionalName={selectedBooking.name}
                    onAssigned={fetchData}
                />
            )}
        </div>
    );
}
