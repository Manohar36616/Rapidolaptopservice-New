import { Card, CardContent } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface AdminStatsCardProps {
    title: string;
    value: string | number;
    description: string;
    icon: LucideIcon;
    trend?: string;
    trendUp?: boolean;
    colorClass?: string;
}

export default function AdminStatsCard({ title, value, description, icon: Icon, trend, trendUp, colorClass = "bg-blue-50 text-blue-600" }: AdminStatsCardProps) {
    return (
        <Card className="border-none shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-6">
                <div className="flex justify-between items-start">
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">{title}</p>
                        <h3 className="text-2xl font-bold text-slate-900 mb-1">{value}</h3>
                        <div className="flex items-center gap-2">
                            {trend && (
                                <span className={`text-xs font-bold px-1.5 py-0.5 rounded ${trendUp ? 'bg-green-100 text-green-700' : 'bg-rose-100 text-rose-700'}`}>
                                    {trend}
                                </span>
                            )}
                            <p className="text-xs text-slate-500 truncate">{description}</p>
                        </div>
                    </div>
                    <div className={`p-3 rounded-xl ${colorClass}`}>
                        <Icon className="w-5 h-5" />
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
