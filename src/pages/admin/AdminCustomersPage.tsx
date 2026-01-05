import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { UserProfile, Booking } from "@/types/db";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Users, ExternalLink, Star } from "lucide-react";

export default function AdminCustomersPage() {
    const [customers, setCustomers] = useState<{ profile: UserProfile, stats: any }[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        fetchCustomers();
    }, []);

    const fetchCustomers = async () => {
        setLoading(true);
        // Get profiles and link with booking summaries
        const { data: profiles } = await supabase.from('user_profiles' as any).select('*');
        const { data: bookings } = await supabase.from('bookings').select('customer_id, total_amount, status');

        if (profiles) {
            const customerData = (profiles as any[]).map(profile => {
                const userBookings = (bookings as any[])?.filter(b => b.customer_id === profile.id) || [];
                const totalSpent = userBookings.reduce((sum, b) => sum + (b.total_amount || 0), 0);
                const completedJobs = userBookings.filter(b => b.status === 'COMPLETED').length;
                return {
                    profile: profile as UserProfile,
                    stats: { totalSpent, completedJobs, totalBookings: userBookings.length }
                };
            });
            setCustomers(customerData);
        }
        setLoading(false);
    };

    const filteredCustomers = customers.filter(c =>
        c.profile.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.profile.phone_number?.includes(searchTerm)
    );

    const getTier = (stats: any) => {
        if (stats.totalSpent > 15000 || stats.completedJobs > 10) return { label: 'Platinum', color: 'bg-indigo-50 text-indigo-700 border-indigo-200', icon: 'fill-indigo-700' };
        if (stats.totalSpent > 5000) return { label: 'Gold', color: 'bg-amber-50 text-amber-700 border-amber-200', icon: 'fill-amber-700' };
        return { label: 'Silver', color: 'bg-slate-50 text-slate-700 border-slate-200', icon: 'fill-slate-400' };
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                    <Users className="w-5 h-5" /> Customer CRM
                </h2>
            </div>

            <div className="flex gap-4 bg-white p-4 rounded-xl border shadow-sm">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <Input
                        placeholder="Search by name or phone..."
                        className="pl-10"
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
                <Table>
                    <TableHeader className="bg-slate-50">
                        <TableRow>
                            <TableHead>Customer</TableHead>
                            <TableHead>Phone</TableHead>
                            <TableHead className="text-center">Bookings</TableHead>
                            <TableHead>Total Spent</TableHead>
                            <TableHead>Tier</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {loading ? (
                            <TableRow><TableCell colSpan={6} className="text-center py-10">Loading...</TableCell></TableRow>
                        ) : filteredCustomers.length === 0 ? (
                            <TableRow><TableCell colSpan={6} className="text-center py-10">No customers found</TableCell></TableRow>
                        ) : (
                            filteredCustomers.map((c) => {
                                const tier = getTier(c.stats);
                                return (
                                    <TableRow key={c.profile.id} className="hover:bg-slate-50 transition-colors">
                                        <TableCell>
                                            <div className="font-bold text-slate-900">{c.profile.full_name}</div>
                                            <div className="text-[10px] text-slate-400">ID: {c.profile.id.slice(0, 8)}</div>
                                        </TableCell>
                                        <TableCell className="text-sm font-medium">{c.profile.phone_number}</TableCell>
                                        <TableCell className="text-center">
                                            <span className="font-bold text-slate-900">{c.stats.completedJobs}</span>
                                            <span className="text-slate-400 text-xs"> / {c.stats.totalBookings}</span>
                                        </TableCell>
                                        <TableCell className="font-bold text-slate-900">₹{c.stats.totalSpent.toLocaleString()}</TableCell>
                                        <TableCell>
                                            <Badge variant="outline" className={`${tier.color} gap-1 px-2`}>
                                                <Star className={`w-3 h-3 ${tier.icon}`} /> {tier.label}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <Button variant="ghost" size="sm" className="gap-2 text-blue-600 hover:text-blue-700 hover:bg-blue-50" asChild>
                                                <a href={`/admin/bookings?search=${c.profile.phone_number}`}>
                                                    <ExternalLink className="w-4 h-4" /> History
                                                </a>
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                );
                            })
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}
