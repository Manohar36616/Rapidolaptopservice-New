import { useEffect, useState } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Crown, Sparkles } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Skeleton } from "@/components/ui/skeleton";

interface LoyaltyData {
    tier: 'Bronze' | 'Silver' | 'Gold' | 'Platinum';
    points: number;
}

export default function LoyaltyBanner() {
    const { user } = useAuth();
    const [data, setData] = useState<LoyaltyData | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchLoyalty() {
            if (!user) {
                setLoading(false);
                return;
            }

            const { data: loyalty, error } = await supabase
                .from('loyalty_points')
                .select('*')
                .eq('user_id', user.id)
                .maybeSingle();

            if (loyalty) {
                setData(loyalty as LoyaltyData);
            } else {
                // Fallback/Default for display
                setData({ tier: 'Bronze', points: 0 });
            }
            setLoading(false);
        }

        fetchLoyalty();
    }, [user]);

    if (loading) return <Skeleton className="h-24 w-full rounded-lg" />;
    if (!data) return null;

    const getTierColor = (tier: string) => {
        switch (tier) {
            case 'Silver': return 'from-gray-300 to-gray-100 border-gray-300 text-gray-800';
            case 'Gold': return 'from-yellow-200 to-amber-100 border-amber-300 text-amber-900';
            case 'Platinum': return 'from-slate-800 to-slate-600 border-slate-700 text-white';
            default: return 'from-orange-100 to-orange-50 border-orange-200 text-orange-800';
        }
    };

    const nextTierPoints = 1000;
    const progress = (data.points / nextTierPoints) * 100;

    return (
        <Card className={`overflow-hidden border-2 bg-gradient-to-r ${getTierColor(data.tier)}`}>
            <CardContent className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-full ${data.tier === 'Platinum' ? 'bg-slate-700' : 'bg-white/50'}`}>
                        <Crown className={`h-6 w-6 ${data.tier === 'Platinum' ? 'text-purple-300' : 'text-current'}`} />
                    </div>
                    <div>
                        <h3 className="font-bold text-lg flex items-center gap-2">
                            {data.tier} Member
                            {data.tier === 'Gold' && <Sparkles className="h-4 w-4 text-yellow-600 animate-pulse" />}
                        </h3>
                        <p className="text-sm opacity-80">{data.points} points</p>
                    </div>
                </div>

                <div className="text-right w-1/3 min-w-[120px]">
                    <p className="text-xs mb-1 opacity-90">{nextTierPoints - data.points} to Level Up</p>
                    <Progress value={progress} className="h-2 bg-black/10" />
                </div>
            </CardContent>
        </Card>
    );
}
