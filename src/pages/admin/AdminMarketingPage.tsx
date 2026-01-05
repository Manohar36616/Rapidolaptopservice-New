
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger,
} from "@/components/ui/tabs";
import { Megaphone, Users, MessageSquare, Send, CheckCircle2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function AdminMarketingPage() {
    const [customers, setCustomers] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedAudience, setSelectedAudience] = useState<any[]>([]);
    const [audienceType, setAudienceType] = useState("all");
    const [message, setMessage] = useState("Hello {{Name}}, check out our latest offers!");
    const { toast } = useToast();

    useEffect(() => {
        fetchCustomerData();
    }, []);

    const fetchCustomerData = async () => {
        setLoading(true);
        const { data: profiles } = await supabase.from('user_profiles' as any).select('*');
        const { data: bookings } = await supabase.from('bookings').select('customer_id, total_amount, created_at, status');

        if (profiles && bookings) {
            const processed = (profiles as any[]).map(profile => {
                const userBookings = bookings.filter(b => b.customer_id === profile.id);
                const totalSpent = userBookings.reduce((sum, b) => sum + (b.total_amount || 0), 0);
                const lastBooking = userBookings.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())[0];
                const lastVisitDate = lastBooking ? new Date(lastBooking.created_at) : null;

                // Calculate days since last visit
                const daysSinceLastVisit = lastVisitDate
                    ? Math.floor((new Date().getTime() - lastVisitDate.getTime()) / (1000 * 3600 * 24))
                    : 9999;

                return {
                    id: profile.id,
                    name: profile.full_name || "Valued Customer",
                    phone: profile.phone_number,
                    totalSpent,
                    daysSinceLastVisit,
                    visitCount: userBookings.length
                };
            });
            setCustomers(processed);
            setSelectedAudience(processed); // Default to all
        }
        setLoading(false);
    };

    const filterAudience = (type: string) => {
        setAudienceType(type);
        let filtered = customers;
        if (type === 'vip') {
            filtered = customers.filter(c => c.totalSpent > 10000); // VIP Threshhold
            setMessage("Hi {{Name}}, as a VIP member, enjoy 20% off your next service!");
        } else if (type === 'dormant') {
            filtered = customers.filter(c => c.daysSinceLastVisit > 180); // 6 Months
            setMessage("Hi {{Name}}, we haven't seen you in a while. Come back for a free checkup!");
        } else if (type === 'new') {
            filtered = customers.filter(c => c.visitCount === 1 && c.daysSinceLastVisit < 30);
            setMessage("Welcome {{Name}}! Hope your first service was great. Rate us 5 stars!");
        } else {
            setMessage("Hello {{Name}}, check out our latest offers!");
        }
        setSelectedAudience(filtered);
    };

    const handleSendCampaign = () => {
        if (selectedAudience.length === 0) {
            toast({ title: "No Audience", description: "Select segments with users.", variant: "destructive" });
            return;
        }

        // Mock Sending
        toast({
            title: "Campaign Scheduled!",
            description: `Sending to ${selectedAudience.length} customers via SMS/WhatsApp.`,
        });
    };

    return (
        <div className="space-y-6 animate-in fade-in">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                        <Megaphone className="w-6 h-6 text-indigo-600" /> Marketing Hub
                    </h1>
                    <p className="text-slate-500">Engage customers and boost retention.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Audience Selector */}
                <div className="lg:col-span-1 space-y-4">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg flex items-center gap-2">
                                <Users className="w-5 h-5" /> Select Audience
                            </CardTitle>
                            <CardDescription>Who should receive this message?</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            <Button
                                variant={audienceType === 'all' ? 'default' : 'outline'}
                                className="w-full justify-between"
                                onClick={() => filterAudience('all')}
                            >
                                All Customers <Badge variant="secondary">{customers.length}</Badge>
                            </Button>
                            <Button
                                variant={audienceType === 'vip' ? 'default' : 'outline'}
                                className="w-full justify-between"
                                onClick={() => filterAudience('vip')}
                            >
                                VIP Clients (&gt;10k) <Badge variant="secondary">{customers.filter(c => c.totalSpent > 10000).length}</Badge>
                            </Button>
                            <Button
                                variant={audienceType === 'dormant' ? 'default' : 'outline'}
                                className="w-full justify-between"
                                onClick={() => filterAudience('dormant')}
                            >
                                Lost (6+ Months) <Badge variant="secondary">{customers.filter(c => c.daysSinceLastVisit > 180).length}</Badge>
                            </Button>
                            <Button
                                variant={audienceType === 'new' ? 'default' : 'outline'}
                                className="w-full justify-between"
                                onClick={() => filterAudience('new')}
                            >
                                New Joinees <Badge variant="secondary">{customers.filter(c => c.visitCount === 1 && c.daysSinceLastVisit < 30).length}</Badge>
                            </Button>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="text-sm">Audience Preview</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="max-h-[300px] overflow-y-auto space-y-2">
                                {selectedAudience.slice(0, 10).map(c => (
                                    <div key={c.id} className="text-xs flex justify-between p-2 bg-slate-50 rounded">
                                        <span className="font-medium text-slate-700">{c.name}</span>
                                        <span className="text-slate-400">{c.phone}</span>
                                    </div>
                                ))}
                                {selectedAudience.length > 10 && (
                                    <div className="text-center text-xs text-slate-400 italic">
                                        + {selectedAudience.length - 10} more...
                                    </div>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Campaign Composer */}
                <div className="lg:col-span-2">
                    <Card className="h-full flex flex-col">
                        <CardHeader>
                            <CardTitle className="text-lg flex items-center gap-2">
                                <MessageSquare className="w-5 h-5" /> Composer
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="flex-1 flex flex-col gap-4">
                            <Tabs defaultValue="sms" className="w-full">
                                <TabsList>
                                    <TabsTrigger value="sms">SMS / Text</TabsTrigger>
                                    <TabsTrigger value="whatsapp">WhatsApp</TabsTrigger>
                                </TabsList>
                                <TabsContent value="sms" className="mt-4">
                                    <div className="space-y-4">
                                        <div className="space-y-2">
                                            <Label>Message Content</Label>
                                            <div className="relative">
                                                <Textarea
                                                    rows={6}
                                                    value={message}
                                                    onChange={e => setMessage(e.target.value)}
                                                    className="resize-none pr-20"
                                                />
                                                <div className="absolute top-2 right-2 flex flex-col gap-1">
                                                    <Badge variant="outline" className="cursor-pointer hover:bg-slate-100" onClick={() => setMessage(message + " {{Name}}")}>+ Name</Badge>
                                                    <Badge variant="outline" className="cursor-pointer hover:bg-slate-100" onClick={() => setMessage(message + " {{TotalSpent}}")}>+ Spend</Badge>
                                                </div>
                                            </div>
                                            <p className="text-xs text-slate-500 text-right">{message.length} chars</p>
                                        </div>
                                    </div>
                                </TabsContent>
                                <TabsContent value="whatsapp" className="mt-4">
                                    <div className="p-4 bg-green-50 rounded border border-green-100 text-center">
                                        <p className="text-sm text-green-800 font-medium">WhatsApp Business API Integration</p>
                                        <p className="text-xs text-green-600 mt-1">Requires Meta Business Verification to enable template messages.</p>
                                    </div>
                                </TabsContent>
                            </Tabs>

                            <div className="mt-auto pt-6 border-t flex justify-end gap-3">
                                <div className="text-right mr-auto">
                                    <p className="text-sm font-bold text-slate-900">Total Recipients: {selectedAudience.length}</p>
                                    <p className="text-xs text-slate-500">Est. Cost: ₹{(selectedAudience.length * 0.15).toFixed(2)}</p>
                                </div>
                                <Button size="lg" className="bg-indigo-600 hover:bg-indigo-700" onClick={handleSendCampaign}>
                                    <Send className="w-4 h-4 mr-2" /> Send Campaign
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
