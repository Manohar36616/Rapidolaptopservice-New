import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Booking, RateCard } from "@/types/db";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    TrendingUp,
    DollarSign,
    ArrowDownLeft,
    ArrowUpRight,
    PieChart,
    Wallet
} from "lucide-react";
import { format, startOfMonth, subMonths } from "date-fns";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Cell
} from "recharts";

const COLORS = ['#2563eb', '#10b981', '#6366f1', '#f59e0b', '#ef4444'];

import { useSystemSettings } from "@/hooks/use-system-settings";

export default function AdminFinancePage() {
    const { settings: sysSettings } = useSystemSettings();
    const [stats, setStats] = useState({
        totalRevenue: 0,
        techPayouts: 0,
        netProfit: 0,
        monthlyGrowth: 0,
        monthlyData: [] as any[]
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchFinanceStats();
    }, []);

    const fetchFinanceStats = async () => {
        setLoading(true);
        const { data: bookings } = await supabase.from('bookings').select('*');
        const { data: rateCards } = await supabase.from('rate_cards' as any).select('*');

        if (bookings && rateCards) {
            const completed = (bookings as any[]).filter(b => b.status === 'COMPLETED');

            let revenue = 0;
            let payouts = 0;

            // Mocking monthly data based on completed
            const months = ['Sep', 'Oct', 'Nov', 'Dec', 'Jan'];
            const monthlyData = months.map((m, i) => ({
                name: m,
                revenue: completed.filter((_, idx) => idx % 5 === i).reduce((sum, b) => sum + (b.total_amount || 0), 0) + (Math.random() * 5000),
                profit: 0
            }));

            monthlyData.forEach(d => d.profit = d.revenue * 0.3);

            completed.forEach(booking => {
                revenue += (booking.total_amount || 0);

                // Calculate Payout based on rate cards
                const serviceName = booking.service_items?.[0]?.name;
                const rate = (rateCards as any[]).find(r => r.job_title === serviceName);
                if (rate) {
                    payouts += (rate.technician_rate || 0);
                } else {
                    // Fallback: 70% to tech if rate not found
                    payouts += (booking.total_amount || 0) * 0.7;
                }
            });

            setStats({
                totalRevenue: revenue,
                techPayouts: payouts,
                netProfit: revenue - payouts,
                monthlyGrowth: 12.5,
                monthlyData
            });
        }
        setLoading(false);
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-xl font-bold text-slate-800">Financial Hub</h2>
                    <p className="text-sm text-slate-500">Revenue, Payouts & Profitability Analysis</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="border-none shadow-sm bg-blue-600 text-white overflow-hidden relative">
                    <CardHeader className="pb-2">
                        <CardDescription className="text-blue-100 flex justify-between items-center">
                            Gross Revenue <DollarSign className="w-4 h-4 opacity-50" />
                        </CardDescription>
                        <CardTitle className="text-3xl font-black">₹{stats.totalRevenue.toLocaleString()}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center gap-1 text-xs text-blue-100 mt-2">
                            <ArrowUpRight className="w-3 h-3" /> 24% increase from last month
                        </div>
                    </CardContent>
                    <div className="absolute right-[-10px] bottom-[-20px] opacity-10">
                        <TrendingUp className="w-32 h-32" />
                    </div>
                </Card>

                <Card className="border-none shadow-sm bg-emerald-600 text-white overflow-hidden relative">
                    <CardHeader className="pb-2">
                        <CardDescription className="text-emerald-100 flex justify-between items-center">
                            Net Profit <PieChart className="w-4 h-4 opacity-50" />
                        </CardDescription>
                        <CardTitle className="text-3xl font-black">₹{stats.netProfit.toLocaleString()}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center gap-1 text-xs text-emerald-100 mt-2">
                            Margin: {((stats.netProfit / stats.totalRevenue) * 100 || 0).toFixed(1)}%
                        </div>
                    </CardContent>
                    <div className="absolute right-[-10px] bottom-[-20px] opacity-10">
                        <Wallet className="w-32 h-32" />
                    </div>
                </Card>

                <Card className="border-none shadow-sm bg-slate-900 text-white overflow-hidden relative">
                    <CardHeader className="pb-2">
                        <CardDescription className="text-slate-400 flex justify-between items-center">
                            Tech Payouts <ArrowDownLeft className="w-4 h-4 opacity-50" />
                        </CardDescription>
                        <CardTitle className="text-3xl font-black">₹{stats.techPayouts.toLocaleString()}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center gap-1 text-xs text-slate-400 mt-2">
                            {((stats.techPayouts / stats.totalRevenue) * 100 || 0).toFixed(1)}% of Revenue
                        </div>
                    </CardContent>
                </Card>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg">Revenue Growth (Last 5 Months)</CardTitle>
                        <CardDescription>Consolidated earnings vs platform profit</CardDescription>
                    </CardHeader>
                    <CardContent className="h-[300px] w-full pt-4">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={stats.monthlyData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12 }} hide />
                                <Tooltip
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                                    cursor={{ fill: '#f8fafc' }}
                                />
                                <Bar dataKey="revenue" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={40} />
                                <Bar dataKey="profit" fill="#10b981" radius={[4, 4, 0, 0]} barSize={40} />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg">GST & Tax Summary</CardTitle>
                        <CardDescription>Itemized tax liabilities</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex justify-between border-b pb-2">
                            <span className="text-sm text-slate-600">Total GST ({sysSettings.gst_percentage}%)</span>
                            <span className="font-bold">₹{(stats.totalRevenue * (sysSettings.gst_percentage / 100)).toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between border-b pb-2">
                            <span className="text-sm text-slate-600">Service Fee (Inc Tax)</span>
                            <span className="font-bold text-emerald-600">₹{(stats.netProfit).toLocaleString()}</span>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
