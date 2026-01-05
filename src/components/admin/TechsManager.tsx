import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Technician } from "@/types/db";
import {
    Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogDescription
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
    UserPlus,
    Trash2,
    Power,
    MapPin,
    Phone,
    CreditCard,
    CheckCircle2,
    XCircle,
    Mail,
    Percent,
    PlusCircle,
    Search,
    Edit2,
    Briefcase,
    ShieldAlert,
    TrendingUp,
    DollarSign,
    Target
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function TechsManager() {
    const [techs, setTechs] = useState<Technician[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedTech, setSelectedTech] = useState<Technician | null>(null);
    const [isEditOpen, setIsEditOpen] = useState(false);
    const [isAddOpen, setIsAddOpen] = useState(false);
    const [techStats, setTechStats] = useState<Record<string, { totalJobs: number; totalRevenue: number }>>({});
    const [viewReportTech, setViewReportTech] = useState<Technician | null>(null);
    const { toast } = useToast();

    // Form State
    const [formData, setFormData] = useState({
        id: "",
        name: "",
        phone: "",
        email: "",
        employee_id: "",
        photo_url: "https://images.unsplash.com/photo-1543269865-cbf427effbad?w=400&h=400",
        aadhaar_number: "",
        address: "",
        commission_percentage: 45,
        payout_mode: "PERCENTAGE" as 'PERCENTAGE' | 'FIXED',
        fixed_rates: {} as Record<string, number>
    });

    useEffect(() => {
        fetchTechs();
        fetchBookingStats();

        // Realtime Subscription for Technician Status
        const channel = supabase
            .channel('admin-tech-status')
            .on(
                'postgres_changes',
                {
                    event: 'UPDATE',
                    schema: 'public',
                    table: 'technicians'
                },
                (payload) => {
                    setTechs(current => current.map(t => t.id === payload.new.id ? { ...t, ...payload.new } : t));
                }
            )
            .subscribe();

        return () => { supabase.removeChannel(channel); };
    }, []);

    const fetchTechs = async () => {
        setLoading(true);
        const { data, error } = await supabase
            .from('technicians')
            .select('*')
            .order('name', { ascending: true });

        if (!error && data) {
            setTechs(data as Technician[]);
        }
        setLoading(false);
    };

    const fetchBookingStats = async () => {
        const { data, error } = await supabase
            .from('bookings')
            .select('technician_id, total_amount')
            .eq('status', 'COMPLETED');

        if (!error && data) {
            const stats: Record<string, { totalJobs: number; totalRevenue: number }> = {};
            data.forEach(booking => {
                if (!booking.technician_id) return;
                if (!stats[booking.technician_id]) {
                    stats[booking.technician_id] = { totalJobs: 0, totalRevenue: 0 };
                }
                stats[booking.technician_id].totalJobs += 1;
                stats[booking.technician_id].totalRevenue += (booking.total_amount || 0);
            });
            setTechStats(stats);
        }
    };

    const handleAddTech = async () => {
        if (!formData.name || !formData.phone || !formData.email || !formData.employee_id) {
            toast({ title: "Validation Error", description: "Name, Phone, Email, and Employee ID are required", variant: "destructive" });
            return;
        }

        const { data: newTech, error } = await supabase.from('technicians').insert({
            name: formData.name,
            phone: formData.phone,
            email: formData.email,
            employee_id: formData.employee_id,
            photo_url: formData.photo_url,
            aadhaar_number: formData.aadhaar_number,
            address: formData.address,
            commission_percentage: formData.commission_percentage,
            payout_mode: formData.payout_mode,
            status: 'AVAILABLE',
            active: true,
            is_active: true
        }).select().single();

        if (error) {
            toast({ title: "Error Adding Technician", description: error.message, variant: "destructive" });
        } else if (newTech) {
            // Automatic Role Assignment
            // Look for existing user profile by phone to link security role
            const { data: profile } = await supabase
                .from('user_profiles')
                .select('id')
                .eq('phone_number', formData.phone)
                .single();

            if (profile) {
                await supabase.from('user_roles').upsert({
                    user_id: profile.id,
                    role: 'technician'
                }, { onConflict: 'user_id, role' });
            }

            // Sync rates to the new table if in FIXED mode
            if (formData.payout_mode === 'FIXED') {
                await syncServiceRates(newTech.id, formData.fixed_rates);
            }
            toast({ title: "Success", description: "Technician added and role synced." });
            setIsAddOpen(false);
            fetchTechs();
            resetForm();
        }
    };

    const handleEditTech = async () => {
        if (!selectedTech) return;
        const { error } = await supabase.from('technicians').update({
            name: formData.name,
            phone: formData.phone,
            email: formData.email,
            employee_id: formData.employee_id,
            photo_url: formData.photo_url,
            aadhaar_number: formData.aadhaar_number,
            address: formData.address,
            commission_percentage: formData.commission_percentage,
            payout_mode: formData.payout_mode
        }).eq('id', selectedTech.id);

        if (!error) {
            // Sync Role as well on Edit
            const { data: profile } = await supabase
                .from('user_profiles')
                .select('id')
                .eq('phone_number', formData.phone)
                .single();

            if (profile) {
                await supabase.from('user_roles').upsert({
                    user_id: profile.id,
                    role: 'technician'
                }, { onConflict: 'user_id, role' });
            }

            if (formData.payout_mode === 'FIXED') {
                await syncServiceRates(selectedTech.id, formData.fixed_rates);
            }
            toast({ title: "Success", description: "Technician profile updated and role synced." });
            setIsEditOpen(false);
            fetchTechs();
        } else {
            toast({ title: "Update Failed", description: error.message, variant: "destructive" });
        }
    };

    const syncServiceRates = async (techId: string, rates: Record<string, number>) => {
        // First, clear old rates for this tech
        await supabase.from('technician_service_rates').delete().eq('technician_id', techId);

        // Prepare new rates
        const rateEntries = Object.entries(rates).map(([name, rate]) => ({
            technician_id: techId,
            service_name: name,
            rate: rate
        }));

        if (rateEntries.length > 0) {
            const { error } = await supabase.from('technician_service_rates').insert(rateEntries);
            if (error) console.error("Error syncing rates:", error);
        }

        // Also update JSONB for legacy support/ease of access
        await supabase.from('technicians').update({ fixed_rates: rates }).eq('id', techId);
    };

    const resetForm = () => {
        setFormData({
            id: "", name: "", phone: "", email: "", employee_id: "",
            photo_url: "https://images.unsplash.com/photo-1543269865-cbf427effbad?w=400&h=400",
            aadhaar_number: "", address: "",
            commission_percentage: 45,
            payout_mode: "PERCENTAGE" as 'PERCENTAGE' | 'FIXED',
            fixed_rates: {}
        });
    };

    const filteredTechs = techs.filter(t =>
        t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.employee_id?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.phone.includes(searchTerm)
    );

    const toggleStatus = async (id: string, currentStatus: string) => {
        const newStatus = currentStatus === 'AVAILABLE' ? 'BUSY' : 'AVAILABLE';
        const { error } = await supabase
            .from('technicians')
            .update({ status: newStatus })
            .eq('id', id);

        if (!error) {
            setTechs(techs.map(t => t.id === id ? { ...t, status: newStatus as any } : t));
            toast({ title: "Status Updated", description: `Technician is now ${newStatus} ` });
        }
    };

    const toggleActive = async (id: string, isActive: boolean) => {
        const { error } = await supabase
            .from('technicians')
            .update({ is_active: !isActive, active: !isActive }) // Update both for consistency
            .eq('id', id);

        if (!error) {
            setTechs(techs.map(t => t.id === id ? { ...t, is_active: !isActive, active: !isActive } : t));
            toast({ title: isActive ? "Deactivated" : "Activated", description: `Technician access ${isActive ? "revoked" : "restored"}.` });
        } else {
            toast({ title: "Error", description: error.message, variant: "destructive" });
        }
    };

    const deleteTech = async (id: string) => {
        if (!confirm("Are you sure you want to delete this technician? This cannot be undone.")) return;

        const { error } = await supabase.from('technicians').delete().eq('id', id);
        if (!error) {
            setTechs(techs.filter(t => t.id !== id));
            toast({ title: "Deleted", description: "Technician removed permanently." });
        }
    };

    return (
        <div className="space-y-6 animate-in fade-in">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-4 rounded-xl border shadow-sm">
                <div className="relative w-full md:w-96">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <Input
                        placeholder="Search by Name, Employee ID or Phone..."
                        className="pl-10"
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="flex gap-2 w-full md:w-auto">
                    <Dialog open={isAddOpen} onOpenChange={(open) => { setIsAddOpen(open); if (!open) resetForm(); }}>
                        <DialogTrigger asChild>
                            <Button className="bg-slate-900 gap-2 flex-1 md:flex-none">
                                <UserPlus className="w-4 h-4" /> Add Technician
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[700px]">
                            <DialogHeader>
                                <DialogTitle>Onboard New Technician</DialogTitle>
                                <DialogDescription>Enter the details for the new technician.</DialogDescription>
                            </DialogHeader>
                            <TechnicianForm formData={formData} setFormData={setFormData} />
                            <DialogFooter>
                                <Button onClick={handleAddTech}>Create Profile & Invite</Button>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>
                </div>
            </div>


            {/* Edit Dialog */}
            <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
                <DialogContent className="sm:max-w-[700px]">
                    <DialogHeader>
                        <DialogTitle>Edit Technician Profile</DialogTitle>
                        <DialogDescription>Update technician details and payout settings.</DialogDescription>
                    </DialogHeader>
                    <TechnicianForm formData={formData} setFormData={setFormData} isEdit />
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setIsEditOpen(false)}>Cancel</Button>
                        <Button onClick={handleEditTech}>Save Changes</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            <PayoutReportDialog
                isOpen={!!viewReportTech}
                onClose={() => setViewReportTech(null)}
                technician={viewReportTech}
            />

            {/* Team Analytics Dashboard */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white rounded-xl border p-4 shadow-sm">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-indigo-50 rounded-lg">
                            <TrendingUp className="w-5 h-5 text-indigo-600" />
                        </div>
                        <div>
                            <p className="text-xs text-slate-500 uppercase font-bold">Total Jobs Done</p>
                            <p className="text-2xl font-black text-slate-900">
                                {Object.values(techStats).reduce((acc, s) => acc + s.totalJobs, 0)}
                            </p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-xl border p-4 shadow-sm">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-emerald-50 rounded-lg">
                            <DollarSign className="w-5 h-5 text-emerald-600" />
                        </div>
                        <div>
                            <p className="text-xs text-slate-500 uppercase font-bold">Total Tech Revenue</p>
                            <p className="text-2xl font-black text-slate-900">
                                ₹{Object.values(techStats).reduce((acc, s) => acc + s.totalRevenue, 0).toLocaleString()}
                            </p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-xl border p-4 shadow-sm">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-amber-50 rounded-lg">
                            <Target className="w-5 h-5 text-amber-600" />
                        </div>
                        <div>
                            <p className="text-xs text-slate-500 uppercase font-bold">Active Force</p>
                            <p className="text-2xl font-black text-slate-900">
                                {techs.filter(t => t.active).length} / {techs.length}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredTechs.map((tech) => (
                    <div key={tech.id} className={`bg-white rounded-xl border shadow-sm p-6 flex flex-col gap-4 relative group transition-all ${!tech.active && 'opacity-60 grayscale'} `}>
                        {/* Status Badge */}
                        <div className="absolute top-4 right-4 flex gap-2">
                            <Button
                                variant="ghost"
                                size="sm"
                                className="h-7 w-7 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                                onClick={() => {
                                    setSelectedTech(tech);
                                    setFormData({
                                        id: tech.id,
                                        name: tech.name,
                                        phone: tech.phone,
                                        email: tech.email || "",
                                        employee_id: tech.employee_id || "",
                                        photo_url: tech.photo_url || "",
                                        aadhaar_number: tech.aadhaar_number || "",
                                        address: tech.address || "",
                                        commission_percentage: tech.commission_percentage || 45,
                                        payout_mode: tech.payout_mode || 'PERCENTAGE',
                                        fixed_rates: tech.fixed_rates || {}
                                    });
                                    setIsEditOpen(true);
                                }}
                            >
                                <Edit2 className="w-4 h-4 text-slate-400" />
                            </Button>
                            {tech.active ? (
                                <Badge variant="outline" className={`${tech.status === 'AVAILABLE' ? "bg-emerald-50 text-emerald-700 border-emerald-200" :
                                    tech.status === 'BUSY' ? "bg-amber-50 text-amber-700 border-amber-200" :
                                        "bg-slate-100 text-slate-500 border-slate-200"
                                    } `}>
                                    {tech.status || 'OFFLINE'}
                                </Badge>
                            ) : (
                                <Badge variant="destructive">INACTIVE</Badge>
                            )}
                        </div>

                        {/* Profile Info */}
                        <div className="flex items-center gap-4">
                            <img
                                src={tech.photo_url || "https://images.unsplash.com/photo-1543269865-cbf427effbad?w=400&h=400"}
                                alt={tech.name}
                                className="w-16 h-16 rounded-full object-cover bg-slate-100 ring-2 ring-slate-50"
                            />
                            <div>
                                <h3 className="font-bold text-slate-900">{tech.name}</h3>
                                <div className="flex items-center gap-2">
                                    <p className="text-[10px] font-mono text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded inline-block">
                                        {tech.employee_id || "NO ID"}
                                    </p>
                                    <Badge variant="secondary" className="text-[10px] bg-slate-100 text-slate-600">
                                        {tech.payout_mode === 'PERCENTAGE' ? `${tech.commission_percentage || 45}% Share` : 'Fixed Rates'}
                                    </Badge>
                                </div>
                                <p className="text-sm text-slate-500 flex items-center gap-1 mt-1">
                                    <Phone className="w-3 h-3" /> {tech.phone}
                                </p>
                            </div>
                        </div>

                        {/* Details */}
                        <div className="space-y-2 text-sm text-slate-600 bg-slate-50 p-3 rounded-lg">
                            <div className="flex items-center gap-2">
                                <Mail className="w-4 h-4 text-slate-400" />
                                <span className="text-xs truncate">{tech.email || "No email"}</span>
                            </div>
                            <div className="flex items-start gap-2">
                                <MapPin className="w-4 h-4 mt-0.5 text-slate-400" />
                                <span className="text-xs truncate">{tech.address || "No address provided"}</span>
                            </div>
                        </div>

                        {/* Performance Stats */}
                        <div className="grid grid-cols-2 gap-2 border-t pt-4">
                            <div className="text-center p-2 rounded-lg bg-slate-50/50">
                                <p className="text-[10px] text-slate-500 uppercase font-bold">Jobs</p>
                                <p className="text-sm font-black text-slate-900">{techStats[tech.id]?.totalJobs || 0}</p>
                            </div>
                            <div className="text-center p-2 rounded-lg bg-slate-50/50">
                                <p className="text-[10px] text-slate-500 uppercase font-bold">Earnings</p>
                                <p className="text-sm font-black text-emerald-600">₹{(techStats[tech.id]?.totalRevenue || 0).toLocaleString()}</p>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="grid grid-cols-2 gap-3 pt-2">
                            <Button
                                variant="outline"
                                size="sm"
                                className={tech.status === 'AVAILABLE' ? "hover:bg-amber-50 hover:text-amber-700" : "hover:bg-green-50 hover:text-green-700"}
                                onClick={() => toggleStatus(tech.id, tech.status)}
                                disabled={!tech.active}
                            >
                                {tech.status === 'AVAILABLE' ? (
                                    <><XCircle className="w-4 h-4 mr-2" /> Mark Busy</>
                                ) : (
                                    <><CheckCircle2 className="w-4 h-4 mr-2" /> Available</>
                                )}
                            </Button>

                            {/* Activate / Deactivate Toggle */}
                            <Button
                                variant="outline"
                                size="sm"
                                className={tech.active ? "text-orange-600 hover:bg-orange-50 border-orange-200" : "text-emerald-600 hover:bg-emerald-50 border-emerald-200"}
                                onClick={() => toggleActive(tech.id, tech.active)}
                            >
                                <Power className="w-4 h-4 mr-2" /> {tech.active ? "Deactivate" : "Activate"}
                            </Button>

                            <Button
                                variant="secondary"
                                size="sm"
                                className="col-span-2 mt-2 bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200"
                                onClick={() => setViewReportTech(tech)}
                            >
                                <Briefcase className="w-4 h-4 mr-2 text-slate-500" /> View Payout Report
                            </Button>
                        </div>
                    </div>
                ))}
            </div>
            {techs.length === 0 && !loading && (
                <div className="text-center py-20 bg-white rounded-xl border border-dashed text-slate-400">
                    No technicians onboarded yet.
                </div>
            )}
        </div>
    );
}

function TechnicianForm({ formData, setFormData, isEdit = false }: { formData: any, setFormData: any, isEdit?: boolean }) {
    return (
        <div className="grid grid-cols-2 gap-4 py-4">
            <div className="space-y-2">
                <Label htmlFor="name">Full Name *</Label>
                <Input id="name" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} placeholder="e.g. Rahul Sharma" />
            </div>
            <div className="space-y-2">
                <Label htmlFor="emp_id">Employee ID *</Label>
                <Input id="emp_id" value={formData.employee_id} onChange={e => setFormData({ ...formData, employee_id: e.target.value })} placeholder="EMP-001" />
            </div>
            <div className="space-y-2">
                <Label htmlFor="email">Email (Login) *</Label>
                <Input id="email" type="email" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} placeholder="tech@company.com" disabled={isEdit} />
            </div>
            <div className="space-y-2">
                <Label htmlFor="phone">Mobile Number *</Label>
                <Input id="phone" value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })} placeholder="+91 98765 43210" />
            </div>

            <div className="col-span-2 space-y-3 pt-6 border-t mt-4">
                <Label className="text-sm font-bold text-slate-900 flex items-center gap-2">
                    Payout Configuration
                </Label>
                <div className="flex gap-4 p-1 bg-slate-100 rounded-lg w-fit">
                    <Button
                        type="button"
                        variant={formData.payout_mode === 'PERCENTAGE' ? 'default' : 'ghost'}
                        size="sm"
                        className="text-xs h-8"
                        onClick={() => setFormData({ ...formData, payout_mode: 'PERCENTAGE' })}
                    >
                        Percentage Based
                    </Button>
                    <Button
                        type="button"
                        variant={formData.payout_mode === 'FIXED' ? 'default' : 'ghost'}
                        size="sm"
                        className="text-xs h-8"
                        onClick={() => setFormData({ ...formData, payout_mode: 'FIXED' })}
                    >
                        Fixed Per Service
                    </Button>
                </div>
            </div>

            {formData.payout_mode === 'PERCENTAGE' ? (
                <div className="space-y-2 animate-in slide-in-from-top-2">
                    <Label htmlFor="commission">Commission Percentage (%)</Label>
                    <div className="relative">
                        <Percent className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <Input id="commission" type="number" className="pl-10" value={formData.commission_percentage} onChange={e => setFormData({ ...formData, commission_percentage: parseInt(e.target.value) || 0 })} />
                    </div>
                    <p className="text-[10px] text-slate-400">Technician gets a percentage of Net Job Profit.</p>
                </div>
            ) : (
                <div className="space-y-2 animate-in slide-in-from-top-2">
                    <Label>Fixed Rate Mode Active</Label>
                    <div className="p-3 bg-indigo-50 rounded border border-indigo-100 flex items-center gap-3">
                        <CreditCard className="w-5 h-5 text-indigo-600" />
                        <span className="text-xs text-indigo-700 font-medium">Technician gets paid a fixed amount per service regardless of profit.</span>
                    </div>
                </div>
            )}
            <div className="space-y-2">
                <Label htmlFor="aadhaar">Aadhaar Number</Label>
                <Input id="aadhaar" value={formData.aadhaar_number} onChange={e => setFormData({ ...formData, aadhaar_number: e.target.value })} placeholder="XXXX-XXXX-XXXX" />
            </div>
            <div className="col-span-2 space-y-2">
                <Label htmlFor="address">Address</Label>
                <Input id="address" value={formData.address} onChange={e => setFormData({ ...formData, address: e.target.value })} placeholder="Area, City" />
            </div>
            <div className="col-span-2 space-y-3 pt-6 border-t mt-4" style={{ display: formData.payout_mode === 'FIXED' ? 'block' : 'none' }}>
                <Label className="text-sm font-bold text-slate-900 flex items-center gap-2">
                    <PlusCircle className="w-4 h-4 text-emerald-500" /> Service Rate Overrides (Fixed Amount)
                </Label>
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label className="text-[10px] uppercase text-slate-400">Service Name (e.g. OS Upgrade)</Label>
                        <Input id="new_service_key" placeholder="Service Name" onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                                const input = e.currentTarget;
                                const val = input.value.trim();
                                if (val) {
                                    setFormData({ ...formData, fixed_rates: { ...formData.fixed_rates, [val]: 0 } });
                                    input.value = "";
                                }
                            }
                        }} />
                    </div>
                </div>
                <div className="space-y-2 max-h-40 overflow-y-auto pr-2">
                    {Object.entries(formData.fixed_rates).map(([service, rate]) => (
                        <div key={service} className="flex items-center gap-3 bg-slate-50 p-2 rounded border border-slate-100 group animate-in slide-in-from-left-2">
                            <span className="flex-1 text-xs font-semibold text-slate-700">{service}</span>
                            <div className="relative w-24">
                                <span className="absolute left-2 top-1/2 -translate-y-1/2 text-[10px] text-slate-400">₹</span>
                                <Input
                                    type="number"
                                    className="h-7 pl-6 text-xs bg-white"
                                    value={rate as number}
                                    onChange={e => setFormData({
                                        ...formData,
                                        fixed_rates: { ...formData.fixed_rates, [service]: parseInt(e.target.value) || 0 }
                                    })}
                                />
                            </div>
                            <Button
                                variant="ghost"
                                size="icon"
                                className="h-7 w-7 text-rose-500 hover:text-rose-700 hover:bg-rose-50 opacity-0 group-hover:opacity-100 transition-opacity"
                                onClick={() => {
                                    const next = { ...formData.fixed_rates };
                                    delete next[service];
                                    setFormData({ ...formData, fixed_rates: next });
                                }}
                            >
                                <Trash2 className="w-3 h-3" />
                            </Button>
                        </div>
                    ))}
                    {Object.keys(formData.fixed_rates).length === 0 && (
                        <p className="text-[10px] text-slate-400 italic">No custom fixed rates added.</p>
                    )}
                </div>
            </div>
        </div>
    );
}

function PayoutReportDialog({ isOpen, onClose, technician }: { isOpen: boolean, onClose: () => void, technician: Technician | null }) {
    const [reportData, setReportData] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);
    const [totals, setTotals] = useState({ revenue: 0, spares: 0, net: 0, techShare: 0, companyShare: 0 });

    useEffect(() => {
        if (isOpen && technician) {
            generateReport();
        }
    }, [isOpen, technician]);

    const generateReport = async () => {
        if (!technician) return;
        setLoading(true);

        // Fetch completed bookings for this tech
        // Fetch completed bookings for this tech
        // Support both technician_id (UUID) and the tech's actual ID from technicians table
        // We also check professional_id for legacy data
        const { data: bookings } = await supabase
            .from('bookings')
            .select(`
                *,
                booking_parts (
                    quantity,
                    cost_price,
                    total_price
                )
            `)
            .or(`technician_id.eq.${technician.id},professional_id.eq.${technician.id}`)
            .eq('status', 'COMPLETED')
            .order('updated_at', { ascending: false });

        if (bookings) {
            let totalRevenue = 0;
            let totalSpares = 0;
            let totalNet = 0;
            let totalTech = 0;
            let totalCompany = 0;

            const computed = bookings.map(booking => {
                const revenue = booking.total_amount || 0;
                // Calculate actual spare cost (if captured) - failing that, assume 0 for now or usage 'cost_price' column in parts
                const spareCost = booking.booking_parts?.reduce((sum: number, part: any) => sum + ((part.cost_price || 0) * (part.quantity || 1)), 0) || 0;
                const netProfit = revenue - spareCost;

                let techShare = 0;
                let calculationNote = "";

                if (technician.payout_mode === 'FIXED') {
                    const serviceType = booking.service_type || "General";
                    const rate = technician.fixed_rates?.[serviceType] || 0;
                    techShare = rate;
                    calculationNote = `Fixed Rate (${serviceType})`;
                } else {
                    const pct = technician.commission_percentage || 45;
                    techShare = netProfit * (pct / 100);
                    calculationNote = `${pct}% of Net Profit`;
                }

                const companyShare = netProfit - techShare;

                totalRevenue += revenue;
                totalSpares += spareCost;
                totalNet += netProfit;
                totalTech += techShare;
                totalCompany += companyShare;

                return {
                    id: booking.job_code || booking.id.slice(0, 8).toUpperCase(),
                    date: new Date(booking.created_at).toLocaleDateString(),
                    service: booking.service_type || "Service",
                    revenue,
                    spareCost,
                    netProfit,
                    techShare,
                    companyShare,
                    note: calculationNote
                };
            });

            setReportData(computed);
            setTotals({
                revenue: totalRevenue,
                spares: totalSpares,
                net: totalNet,
                techShare: totalTech,
                companyShare: totalCompany
            });
        }
        setLoading(false);
    };

    if (!technician) return null;

    return (
        <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
            <DialogContent className="sm:max-w-[900px]">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <Briefcase className="w-5 h-5 text-indigo-600" />
                        Payout Report: <span className="text-slate-900 font-bold">{technician.name}</span>
                    </DialogTitle>
                    <DialogDescription>
                        Detailed financial breakdown of completed jobs.
                        <Badge variant="outline" className="ml-2">
                            Mode: {technician.payout_mode}
                        </Badge>
                    </DialogDescription>
                </DialogHeader>

                <div className="grid grid-cols-4 gap-4 py-4">
                    <div className="bg-slate-50 p-3 rounded-lg border">
                        <p className="text-[10px] uppercase text-slate-500 font-bold">Total Revenue</p>
                        <p className="text-xl font-bold text-slate-900">₹{totals.revenue.toLocaleString()}</p>
                    </div>
                    <div className="bg-rose-50 p-3 rounded-lg border border-rose-100">
                        <p className="text-[10px] uppercase text-rose-500 font-bold">Spare Costs</p>
                        <p className="text-xl font-bold text-rose-700">₹{totals.spares.toLocaleString()}</p>
                    </div>
                    <div className="bg-indigo-50 p-3 rounded-lg border border-indigo-100">
                        <p className="text-[10px] uppercase text-indigo-500 font-bold">Technician Earning</p>
                        <p className="text-xl font-bold text-indigo-700">₹{totals.techShare.toFixed(0)}</p>
                    </div>
                    <div className="bg-emerald-50 p-3 rounded-lg border border-emerald-100">
                        <p className="text-[10px] uppercase text-emerald-500 font-bold">Company Profit</p>
                        <p className="text-xl font-bold text-emerald-700">₹{totals.companyShare.toFixed(0)}</p>
                    </div>
                </div>

                <div className="rounded-md border h-[300px] overflow-auto">
                    {loading ? (
                        <div className="flex h-full items-center justify-center text-slate-400">Loading payout data...</div>
                    ) : (
                        <table className="w-full text-sm text-left">
                            <thead className="bg-slate-50 text-slate-500 font-medium sticky top-0">
                                <tr>
                                    <th className="p-3">Job ID</th>
                                    <th className="p-3">Date</th>
                                    <th className="p-3">Service</th>
                                    <th className="p-3 text-right">Revenue</th>
                                    <th className="p-3 text-right">Spares</th>
                                    <th className="p-3 text-right">Net Profit</th>
                                    <th className="p-3 text-right text-indigo-600">Tech Share</th>
                                    <th className="p-3 text-right text-emerald-600">Company</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y">
                                {reportData.map((row) => (
                                    <tr key={row.id} className="hover:bg-slate-50/50">
                                        <td className="p-3 font-mono text-xs">{row.id}</td>
                                        <td className="p-3 text-slate-500">{row.date}</td>
                                        <td className="p-3">
                                            {row.service}
                                            <div className="text-[10px] text-slate-400">{row.note}</div>
                                        </td>
                                        <td className="p-3 text-right font-medium">₹{row.revenue}</td>
                                        <td className="p-3 text-right text-rose-500">-₹{row.spareCost}</td>
                                        <td className="p-3 text-right font-bold">₹{row.netProfit}</td>
                                        <td className="p-3 text-right font-bold text-indigo-600 bg-indigo-50/30">₹{row.techShare.toFixed(0)}</td>
                                        <td className="p-3 text-right font-bold text-emerald-600">₹{row.companyShare.toFixed(0)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </DialogContent>
        </Dialog>
    );
}

