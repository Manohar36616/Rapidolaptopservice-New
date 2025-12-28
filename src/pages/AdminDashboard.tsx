import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Booking } from "@/types/db";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Users, FileText, CalendarCheck, TrendingUp } from "lucide-react";

export default function AdminDashboard() {
    const { user } = useAuth();
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [stats, setStats] = useState({ totalRevenue: 0, activeJobs: 0, customers: 0 });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        const { data: bookingData } = await supabase
            .from('bookings')
            .select('*')
            .order('created_at', { ascending: false });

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
    };

    return (
        <div className="min-h-screen pt-24 pb-12 bg-gray-50">
            <div className="container mx-auto px-4">
                <h1 className="text-3xl font-bold mb-8 text-gray-800">Admin Dashboard</h1>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <Card>
                        <CardContent className="p-6 flex items-center">
                            <div className="p-4 bg-green-100 rounded-full mr-4">
                                <TrendingUp className="h-6 w-6 text-green-600" />
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Total Revenue</p>
                                <h3 className="text-2xl font-bold">₹{stats.totalRevenue.toLocaleString()}</h3>
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="p-6 flex items-center">
                            <div className="p-4 bg-blue-100 rounded-full mr-4">
                                <CalendarCheck className="h-6 w-6 text-blue-600" />
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Active Jobs</p>
                                <h3 className="text-2xl font-bold">{stats.activeJobs}</h3>
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="p-6 flex items-center">
                            <div className="p-4 bg-purple-100 rounded-full mr-4">
                                <Users className="h-6 w-6 text-purple-600" />
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Unique Customers</p>
                                <h3 className="text-2xl font-bold">{stats.customers}</h3>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <Tabs defaultValue="bookings" className="w-full">
                    <TabsList className="mb-6">
                        <TabsTrigger value="bookings">Recent Bookings</TabsTrigger>
                        <TabsTrigger value="professionals">Professionals</TabsTrigger>
                    </TabsList>

                    <TabsContent value="bookings">
                        <Card>
                            <CardHeader>
                                <CardTitle>Recent Bookings</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="overflow-x-auto">
                                    <table className="w-full">
                                        <thead className="border-b">
                                            <tr className="text-left text-sm text-gray-500">
                                                <th className="pb-3 pl-2">Job Code</th>
                                                <th className="pb-3">Service</th>
                                                <th className="pb-3">Customer</th>
                                                <th className="pb-3">Status</th>
                                                <th className="pb-3">Amount</th>
                                                <th className="pb-3">Date</th>
                                            </tr>
                                        </thead>
                                        <tbody className="text-sm">
                                            {bookings.map((booking) => (
                                                <tr key={booking.id} className="border-b last:border-0 hover:bg-gray-50">
                                                    <td className="py-4 pl-2 font-mono text-xs">{booking.job_code}</td>
                                                    <td className="py-4">
                                                        <div className="font-medium text-slate-700">
                                                            {booking.service_items?.[0]?.name || "General Service"}
                                                        </div>
                                                        {booking.service_items?.[0]?.brand && (
                                                            <Badge variant="outline" className="text-[10px] h-4 px-1 mt-1">
                                                                {booking.service_items[0].brand} {booking.service_items[0].model}
                                                            </Badge>
                                                        )}
                                                    </td>
                                                    <td className="py-4">
                                                        <div className="font-medium">{booking.customer_name}</div>
                                                        <div className="text-xs text-gray-500">{booking.customer_phone}</div>
                                                    </td>
                                                    <td className="py-4">
                                                        <Badge variant={booking.status === 'completed' ? 'default' : 'secondary'}>
                                                            {booking.status}
                                                        </Badge>
                                                    </td>
                                                    <td className="py-4">₹{booking.total_amount}</td>
                                                    <td className="py-4 text-gray-500">
                                                        {new Date(booking.created_at || Date.now()).toLocaleDateString()}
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
                        <div className="text-center py-12 text-gray-500">
                            <Users className="h-12 w-12 mx-auto mb-4 opacity-50" />
                            <p>Professional management coming soon</p>
                            <Button variant="outline" className="mt-4">Add Professional</Button>
                        </div>
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    );
}
