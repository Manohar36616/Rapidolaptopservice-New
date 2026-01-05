import { useEffect, useState } from "react";
import { Booking, ActivityLog } from "@/types/db";
import { supabase } from "@/integrations/supabase/client";
import { formatDistanceToNow } from "date-fns";
import AdminStatsCard from "./AdminStatsCard";
import {
    Banknote,
    Briefcase,
    Clock,
    CheckCircle2,
    TrendingUp,
    Activity,
    PackageSearch
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface AdminOverviewProps {
    bookings: Booking[];
    inventoryItems?: any[];
}

export default function AdminOverview({ bookings, inventoryItems = [] }: AdminOverviewProps) {
    const lowStock = inventoryItems.filter(item => item.stock_quantity < 5).length;
    const [recentLogs, setRecentLogs] = useState<ActivityLog[]>([]);

    useEffect(() => {
        fetchLogs();

        // Real-time subscription for new activities
        const channel = supabase
            .channel('activity_logs_realtime')
            .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'activity_logs' }, (payload) => {
                const newLog = payload.new as ActivityLog;
                // Add new log and keep only recent 15
                setRecentLogs(prev => [newLog, ...prev].slice(0, 15));
            })
            .subscribe();

        return () => {
            supabase.removeChannel(channel);
        };
    }, []);

    async function fetchLogs() {
        const { data } = await supabase
            .from('activity_logs')
            .select('*')
            .order('created_at', { ascending: false })
            .limit(15); // Limit fetch to 15 as requested

        if (data) setRecentLogs(data as ActivityLog[]);
    }

    // Calculate Real Stats
    const totalRevenue = bookings
        .filter(b => ['COMPLETED', 'IN_PROGRESS'].includes(b.status))
        .reduce((sum, b) => sum + (b.total_amount || b.estimated_price || 0), 0);

    const activeJobs = bookings.filter(b => ['ASSIGNED', 'IN_PROGRESS'].includes(b.status)).length;
    const pendingRequests = bookings.filter(b => b.status === 'BOOKED').length;
    const completedJobs = bookings.filter(b => b.status === 'COMPLETED').length;

    // Mock Chart Data Bars
    const weeklyData = [40, 65, 30, 85, 55, 90, 45];

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* Quick Stats Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <AdminStatsCard
                    title="Total Revenue"
                    value={`₹${totalRevenue.toLocaleString()}`}
                    description="Gross earnings this month"
                    icon={Banknote}
                    colorClass="bg-emerald-50 text-emerald-600"
                    trend="+12%"
                    trendUp={true}
                />
                <AdminStatsCard
                    title="Active Jobs"
                    value={activeJobs}
                    description="Currently in progress"
                    icon={Briefcase}
                    colorClass="bg-blue-50 text-blue-600"
                />
                <AdminStatsCard
                    title="Inventory Health"
                    value={`${lowStock} Items Low`}
                    description="Requires restocking"
                    icon={PackageSearch}
                    colorClass={lowStock > 0 ? "bg-rose-50 text-rose-600" : "bg-emerald-50 text-emerald-600"}
                    trend={lowStock > 0 ? "Alert" : "Stable"}
                    trendUp={lowStock === 0}
                />
                <AdminStatsCard
                    title="Completed"
                    value={completedJobs}
                    description="Jobs closed this month"
                    icon={CheckCircle2}
                    colorClass="bg-purple-50 text-purple-600"
                    trend="+5"
                    trendUp={true}
                />
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
                {/* Main Chart (Mock) */}
                <Card className="lg:col-span-2 border-none shadow-sm">
                    <CardHeader>
                        <CardTitle className="text-lg text-slate-900 flex justify-between items-center">
                            Weekly Booking Trends
                            <TrendingUp className="w-5 h-5 text-slate-400" />
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="h-64 flex items-end justify-between px-4 pb-0 gap-4">
                            {weeklyData.map((h, i) => (
                                <div key={i} className="flex-1 flex flex-col justify-end gap-2 group cursor-pointer">
                                    <div
                                        className="bg-slate-100 rounded-t-xl group-hover:bg-blue-500 transition-colors relative"
                                        style={{ height: `${h}%` }}
                                    >
                                        <div className="opacity-0 group-hover:opacity-100 absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] py-1 px-2 rounded pointer-events-none transition-opacity">
                                            {h} Jobs
                                        </div>
                                    </div>
                                    <span className="text-xs text-center text-slate-400 font-medium">
                                        {['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* Recent Activity Feed (Real-time) */}
                <Card className="border-none shadow-sm max-h-[400px] overflow-hidden flex flex-col">
                    <CardHeader className="pb-3 border-b flex-shrink-0 bg-white z-10">
                        <CardTitle className="text-lg text-slate-900 flex items-center gap-2">
                            <Activity className="w-4 h-4 text-slate-500" /> Recent Activity
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="px-0 overflow-y-auto flex-1">
                        <div className="divide-y divide-slate-50">
                            {recentLogs.length === 0 ? (
                                <div className="p-8 text-center text-slate-400 text-sm">
                                    No recent activity
                                </div>
                            ) : (
                                recentLogs.map((log) => (
                                    <div key={log.id} className="px-6 py-4 flex gap-3 hover:bg-slate-50 transition-colors animate-in fade-in slide-in-from-right-2">
                                        <div className={`mt-1.5 w-2 h-2 rounded-full flex-shrink-0 shadow-sm ${log.action_type === 'COMPLETED' ? 'bg-emerald-500 shadow-emerald-200' :
                                            log.action_type === 'CREATED' ? 'bg-amber-500 shadow-amber-200' :
                                                log.action_type === 'ASSIGNED' ? 'bg-blue-500 shadow-blue-200' :
                                                    'bg-slate-400'
                                            }`} />
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-semibold text-slate-800 break-words">
                                                {log.description}
                                            </p>
                                            <p className="text-[10px] text-slate-400 font-medium mt-1 flex items-center gap-1">
                                                <Clock className="w-3 h-3" />
                                                {formatDistanceToNow(new Date(log.created_at), { addSuffix: true })}
                                            </p>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
