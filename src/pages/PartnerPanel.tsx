import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
    Play, AlertCircle, KeyRound, DollarSign, Power, User, ShieldCheck,
    Briefcase, LogOut, Clock, Calendar, CheckCircle2, MapPin, CheckCircle, Navigation, Phone, Settings,
    LayoutDashboard, History as HistoryIcon, MessageSquare, Plus, Trash2, Camera, PenTool,
    Sun, Moon, RefreshCw, ClipboardCheck, HardDrive, X
} from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Textarea } from "@/components/ui/textarea";
import Logo from "@/components/Logo";
import { format } from "date-fns";
import { Booking, Technician } from "@/types/db";
import { Skeleton } from "@/components/ui/skeleton";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
type Theme = "midnight" | "titanium";

const PartnerPanel = () => {
    const { user, loading: authLoading, signOut } = useAuth();
    const [technician, setTechnician] = useState<Technician | null>(null);
    const [activeJobs, setActiveJobs] = useState<Booking[]>([]);
    const [historyJobs, setHistoryJobs] = useState<Booking[]>([]);
    const [loading, setLoading] = useState(true);
    const [todayEarnings, setTodayEarnings] = useState(0);
    const [monthEarnings, setMonthEarnings] = useState(0);
    const [completedJobs, setCompletedJobs] = useState(0);
    const [activeTab, setActiveTab] = useState("active");

    // Action States
    const [verificationJob, setVerificationJob] = useState<Booking | null>(null);
    const [enteredCode, setEnteredCode] = useState("");
    const [estimateJob, setEstimateJob] = useState<Booking | null>(null);
    const [completionJob, setCompletionJob] = useState<Booking | null>(null);
    const [priceInput, setPriceInput] = useState("");
    const [inventory, setInventory] = useState<any[]>([]);
    const [selectedParts, setSelectedParts] = useState<any[]>([]);
    const [checklistItems, setChecklistItems] = useState<any[]>([]);
    const [showPartsModal, setShowPartsModal] = useState(false);
    const [showChecklistModal, setShowChecklistModal] = useState(false);
    const [signature, setSignature] = useState<string | null>(null);
    const [partCostInput, setPartCostInput] = useState("");
    const [diagnosisInput, setDiagnosisInput] = useState("");
    const [showPickupModal, setShowPickupModal] = useState(false);
    const [pickupData, setPickupData] = useState({ model: "", serial: "", notes: "", estimatedPrice: "99", reason: "" });
    const [pickupSignature, setPickupSignature] = useState<string | null>(null);
    const [showSignatureOverlay, setShowSignatureOverlay] = useState(false);
    const [customServiceName, setCustomServiceName] = useState("");
    const [customServicePrice, setCustomServicePrice] = useState("");
    const [pickupPhoto, setPickupPhoto] = useState<File | null>(null);
    const [isUploading, setIsUploading] = useState(false);
    const [theme, setTheme] = useState<Theme>(() => (localStorage.getItem('partner-theme') as Theme) || "midnight");
    const [expandedJobId, setExpandedJobId] = useState<string | null>(null);

    const getGreeting = () => {
        const hour = new Date().getHours();
        if (hour < 12) return "Good Morning";
        if (hour < 17) return "Good Afternoon";
        return "Good Evening";
    };

    // Image Compression Utility
    const compressImage = async (file: File): Promise<Blob> => {
        return new Promise((resolve, reject) => {
            const img = new Image();
            img.src = URL.createObjectURL(file);
            img.onload = () => {
                const canvas = document.createElement('canvas');
                const ctx = canvas.getContext('2d');
                if (!ctx) return reject('Canvas context error');

                // Resize logic: Max dimension 1024px
                const MAX_SIZE = 1024;
                let width = img.width;
                let height = img.height;

                if (width > height) {
                    if (width > MAX_SIZE) {
                        height = Math.round((height * MAX_SIZE) / width);
                        width = MAX_SIZE;
                    }
                } else {
                    if (height > MAX_SIZE) {
                        width = Math.round((width * MAX_SIZE) / height);
                        height = MAX_SIZE;
                    }
                }

                canvas.width = width;
                canvas.height = height;
                ctx.drawImage(img, 0, 0, width, height);

                canvas.toBlob((blob) => {
                    if (blob) resolve(blob);
                    else reject('Compression failed');
                }, 'image/jpeg', 0.7); // 70% quality
            };
            img.onerror = (err) => reject(err);
        });
    };

    const navigate = useNavigate();
    const { toast } = useToast();

    useEffect(() => {
        localStorage.setItem('partner-theme', theme);
        const root = document.documentElement;
        root.classList.remove('partner-midnight', 'partner-titanium');
        root.classList.add(`partner-${theme}`);
    }, [theme]);

    useEffect(() => {
        let mounted = true;

        if (!authLoading) {
            if (user) {
                checkAccessAndFetch(mounted);
            } else {
                navigate('/partner/login');
            }
        }

        return () => { mounted = false; };
    }, [user, authLoading]);

    const checkAccessAndFetch = async (mounted: boolean) => {
        try {
            if (!user?.email) return;

            const { data: tech, error } = await (supabase as any)
                .from('technicians')
                .select('*')
                .eq('email', user.email)
                .single();

            if (!mounted) return;

            if (error || !tech) {
                toast({ title: "Portal Restricted", description: "This area is only for registered partners.", variant: "destructive" });
                navigate('/partner/login');
                return;
            }

            if (!tech.active && !tech.is_active) {
                toast({ title: "Account Inactive", description: "Your partner account has been deactivated. Contact Admin.", variant: "destructive" });
                signOut();
                return;
            }

            setTechnician(tech as any as Technician);
            fetchJobs(tech.id);
            fetchInventory();

            const channel = supabase
                .channel(`partner-${tech.id}`)
                .on('postgres_changes', { event: '*', schema: 'public', table: 'bookings' }, () => fetchJobs(tech.id))
                .subscribe();

            return () => { supabase.removeChannel(channel); };

        } catch (e) {
            console.error(e);
            if (mounted) navigate('/');
        }
    };

    const fetchInventory = async () => {
        const { data } = await supabase.from('inventory_items' as any).select('*').gt('stock_quantity', 0);
        if (data) setInventory(data);
    };

    const fetchJobs = async (techId: string) => {
        const { data: jobs } = await supabase
            .from('bookings')
            .select('*')
            .or(`technician_id.eq.${techId},professional_id.eq.${techId}`)
            .order('created_at', { ascending: false });

        if (jobs) {
            const typedJobs = jobs as Booking[];
            setActiveJobs(typedJobs.filter(j => ['BOOKED', 'ASSIGNED', 'IN_PROGRESS'].includes(j.status)));
            setHistoryJobs(typedJobs.filter(j => ['COMPLETED', 'CANCELLED'].includes(j.status)));

            const now = new Date();
            const todayStr = format(now, 'yyyy-MM-dd');
            const monthStr = format(now, 'yyyy-MM');

            const todayE = typedJobs
                .filter(j => j.status === 'COMPLETED' && j.created_at.startsWith(todayStr))
                .reduce((acc, job) => acc + Number(job.total_amount || 0), 0);

            const monthE = typedJobs
                .filter(j => j.status === 'COMPLETED' && j.created_at.startsWith(monthStr))
                .reduce((acc, job) => acc + Number(job.total_amount || 0), 0);

            setTodayEarnings(todayE);
            setMonthEarnings(monthE);
            setCompletedJobs(typedJobs.filter(j => j.status === 'COMPLETED').length);
        }
        setLoading(false);
    };

    const fetchChecklist = async (bookingId: string) => {
        const { data } = await supabase.from('booking_checklists' as any).select('*').eq('booking_id', bookingId);
        if (data && data.length > 0) {
            setChecklistItems(data);
        } else {
            const defaults = [
                { item_text: "Internal Cleaning Performed", is_completed: false },
                { item_text: "Thermal Paste Replaced", is_completed: false },
                { item_text: "Hard Drive / SSD Health Checked", is_completed: false },
                { item_text: "Keyboard & Ports Tested", is_completed: false },
                { item_text: "Customer Data Verified", is_completed: false }
            ];
            setChecklistItems(defaults.map(d => ({ ...d, booking_id: bookingId })));
        }
    };

    const fetchUsedParts = async (bookingId: string) => {
        const { data, error } = await supabase.from('booking_parts' as any).select('*, part:inventory_items(*)').eq('booking_id', bookingId);
        if (!error && data) {
            setSelectedParts(data);

            // Auto-update price input if we are in completion flow
            const job = activeJobs.find(j => j.id === bookingId);
            if (job) {
                const partsTotal = data.reduce((sum: number, p: any) => sum + (Number(p.total_price) || 0), 0);
                const baseServicesTotal = (job.service_items as any[]).reduce((sum, item) => sum + (Number(item.price) || 0), 0);
                const serviceFee = job.service_fee || 49;
                setPriceInput((baseServicesTotal + partsTotal + serviceFee).toString());
            }
        }
    };

    const handleAddPart = async (partId: string) => {
        const jobInProgress = activeJobs.find(j => j.status === 'IN_PROGRESS');
        if (!jobInProgress) {
            toast({ title: "No job in progress", variant: "destructive" });
            return;
        }

        const part = inventory.find(p => p.id === partId);
        if (!part) return;

        const { error } = await supabase.from('booking_parts' as any).insert([{
            booking_id: jobInProgress.id,
            part_id: part.id,
            quantity: 1,
            unit_price: part.unit_price,
            total_price: part.unit_price
        }]);

        if (error) {
            console.error("Error adding part:", error);
            toast({ title: "Failed to add part", description: error.message, variant: "destructive" });
            return;
        }

        await (supabase as any).rpc('decrement_inventory', { item_id: part.id, amount: 1 });
        fetchUsedParts(jobInProgress.id);
        fetchInventory();
        toast({ title: "Part Added" });
    };

    const handleDeletePart = async (partId: string, bookingId: string, inventoryItemId?: string) => {
        const { error } = await supabase.from('booking_parts' as any).delete().eq('id', partId);
        if (error) {
            toast({ title: "Delete Failed", variant: "destructive" });
            return;
        }

        if (inventoryItemId) {
            await (supabase as any).rpc('increment_inventory', { item_id: inventoryItemId, amount: 1 });
            fetchInventory();
        }

        fetchUsedParts(bookingId);
        toast({ title: "Item Removed" });
    };

    const handleUpdatePartPrice = async (partId: string, bookingId: string, newPrice: number) => {
        const { error } = await supabase.from('booking_parts' as any).update({
            unit_price: newPrice,
            total_price: newPrice
        }).eq('id', partId);

        if (error) {
            toast({ title: "Update Failed", variant: "destructive" });
            return;
        }

        fetchUsedParts(bookingId);
        toast({ title: "Price Updated" });
    };

    const toggleChecklistItem = async (index: number) => {
        const newItems = [...checklistItems];
        newItems[index].is_completed = !newItems[index].is_completed;
        setChecklistItems(newItems);

        const item = newItems[index];
        if (item.id) {
            await supabase.from('booking_checklists' as any).update({ is_completed: item.is_completed }).eq('id', item.id);
        } else {
            const { data } = await supabase.from('booking_checklists' as any).insert([item]).select();
            if (data) newItems[index] = data[0];
            setChecklistItems(newItems);
        }
    };

    const toggleStatus = async () => {
        if (!technician) return;
        const newStatus = technician.status === 'AVAILABLE' ? 'OFFLINE' : 'AVAILABLE';
        const { error } = await (supabase as any).from('technicians').update({ status: newStatus }).eq('id', technician.id);
        if (!error) {
            setTechnician({ ...technician, status: newStatus });
            toast({ title: newStatus === 'AVAILABLE' ? "Online" : "Offline", variant: newStatus === 'AVAILABLE' ? "default" : "destructive" });
        }
    };

    const updateStatus = async (jobId: string, newStatus: string) => {
        const { error } = await supabase.from('bookings').update({ status: newStatus as any }).eq('id', jobId);
        if (!error) {
            toast({ title: "Status Updated" });
            if (technician) fetchJobs(technician.id);
        }
    };

    const handleStartJob = async () => {
        if (!verificationJob) return;
        if (enteredCode === verificationJob.job_start_code || enteredCode === verificationJob.job_code) {
            await updateStatus(verificationJob.id, 'IN_PROGRESS');
            setVerificationJob(null);
            setEnteredCode("");
        } else {
            toast({ title: "Invalid Code", variant: "destructive" });
        }
    };

    const completeJob = async () => {
        if (!completionJob || !priceInput) return;

        const { error } = await supabase.from('bookings').update({
            status: 'COMPLETED',
            total_amount: Number(priceInput),
            digital_signature: signature
        }).eq('id', completionJob.id);

        if (!error) {
            toast({ title: "Job Completed!", description: `Total: ₹${priceInput}` });
            setCompletionJob(null);
            setPriceInput("");
            setSignature(null);
            if (technician) fetchJobs(technician.id);
        }
    };

    const updateEstimate = async () => {
        if (!estimateJob || !priceInput) return;
        const { error } = await (supabase as any).from('bookings').update({ estimated_price: Number(priceInput) }).eq('id', estimateJob.id);
        if (!error) {
            toast({ title: "Estimate Updated" });
            setEstimateJob(null);
            if (technician) fetchJobs(technician.id);
        }
    };

    const updateDiagnosis = async (jobId: string) => {
        if (!diagnosisInput) return;
        const { error } = await (supabase as any).from('bookings').update({ actual_diagnosis: diagnosisInput }).eq('id', jobId);
        if (!error) {
            toast({ title: "Diagnosis Updated" });
            setDiagnosisInput("");
            if (technician) fetchJobs(technician.id);
        }
    };

    const handleUpdateServiceToDiagnosis = async (jobId: string) => {
        const { error } = await supabase.from('bookings').update({
            service_items: [{ name: "Visiting & Technical Diagnosis", price: 99, quantity: 1 }],
            service_fee: 0, // Waive standard fee if resetting to diag
            subtotal: 99,
            total_amount: 99
        }).eq('id', jobId);

        if (!error) {
            toast({ title: "Service Corrected", description: "Job reset to Visiting & Diagnosis (₹99)" });
            fetchJobs(technician?.id || "");
        } else {
            toast({ title: "Update Failed", variant: "destructive" });
        }
    };

    const handlePickup = async (jobId: string) => {
        if (!pickupData.reason || !pickupSignature || !pickupPhoto) {
            toast({ title: "Missing Requirements", description: "Reason, Signature, and Selfie are mandatory.", variant: "destructive" });
            return;
        }

        setIsUploading(true);
        try {
            // 1. Upload Compressed Photo
            const compressedBlob = await compressImage(pickupPhoto);
            const fileName = `${jobId}_${Date.now()}.jpg`;
            const { data: uploadData, error: uploadError } = await supabase.storage.from('pickup-proofs').upload(fileName, compressedBlob, {
                contentType: 'image/jpeg',
                cacheControl: '3600',
                upsert: false
            });

            if (uploadError) throw new Error("Photo upload failed: " + uploadError.message);

            const { data: urlData } = supabase.storage.from('pickup-proofs').getPublicUrl(fileName);
            const photoUrl = urlData.publicUrl;

            // 2. Update Database
            const { error } = await (supabase as any).from('bookings').update({
                is_pickup: true,
                laptop_model: pickupData.model,
                laptop_serial: pickupData.serial,
                pickup_notes: pickupData.notes,
                pickup_reason: pickupData.reason,
                pickup_signature: pickupSignature,
                pickup_photo_url: photoUrl,
                estimated_price: Number(pickupData.estimatedPrice)
            }).eq('id', jobId);

            if (error) throw error;

            toast({ title: "Pickup Recorded", description: "Photo uploaded & details saved." });
            setShowPickupModal(false);

            // 3. Receipt Generation
            const job = activeJobs.find(j => j.id === jobId);
            const customerEmail = job?.customer_email || "";
            // Removed Photo Proof URL from receipt as per privacy requirement
            const receiptText = `Laptop Pickup Receipt\n\nJob ID: ${jobId}\nReason: ${pickupData.reason}\nModel: ${pickupData.model}\nSerial: ${pickupData.serial}\nNotes: ${pickupData.notes}\nEstimated Cost: ₹${pickupData.estimatedPrice}\n\nThank you for choosing Rapido Laptop Service!`;

            const waLink = `https://wa.me/?text=${encodeURIComponent("*Laptop Pickup Receipt*\n\n" + receiptText)}`;
            window.open(waLink, '_blank');

            setTimeout(() => {
                const subject = encodeURIComponent(`Pickup Receipt - ${jobId}`);
                const body = encodeURIComponent(receiptText);
                window.location.href = `mailto:${customerEmail}?subject=${subject}&body=${body}`;
            }, 1000);

            if (technician) fetchJobs(technician.id);

        } catch (e: any) {
            console.error(e);
            toast({ title: "Error", description: e.message, variant: "destructive" });
        } finally {
            setIsUploading(false);
        }
    };

    const handleAddCustomService = async (jobId: string) => {
        if (!customServiceName || !customServicePrice) return;
        const { error } = await supabase.from('booking_parts' as any).insert([{
            booking_id: jobId,
            name_override: customServiceName,
            is_custom_service: true,
            quantity: 1,
            unit_price: Number(customServicePrice),
            total_price: Number(customServicePrice)
        }]);

        if (error) {
            console.error("Error adding service:", error);
            toast({ title: "Failed to add service", description: error.message, variant: "destructive" });
            return;
        }

        toast({ title: "Service Added" });
        setCustomServiceName("");
        setCustomServicePrice("");
        fetchUsedParts(jobId);
    };

    if (loading || !technician) {
        return (
            <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
                <div className="space-y-4 w-full max-w-md">
                    <Skeleton className="h-12 w-full bg-slate-800 rounded-xl" />
                    <Skeleton className="h-40 w-full bg-slate-800 rounded-xl" />
                </div>
            </div>
        );
    }

    return (
        <div className={`min-h-screen bg-background text-foreground pb-24 relative overflow-hidden transition-colors duration-300`}>
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-0">
                <div className="absolute top-0 left-1/4 w-1/2 h-[50vh] bg-amber-500/5 blur-[120px]" />
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-yellow-500/5 blur-[100px]" />
            </div>

            <div className="bg-card border-b border-border sticky top-0 z-50">
                <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div
                            onClick={() => {
                                setExpandedJobId(null);
                                setActiveTab("active");
                            }}
                            className="cursor-pointer active:opacity-70 transition-opacity"
                        >
                            <Logo variant="white" className="scale-75 md:scale-90 origin-left" disableLink />
                        </div>
                        <span className="text-[10px] uppercase font-black tracking-widest text-white hidden md:block opacity-80">Strategic Partner Panel</span>
                    </div>

                    <div className="flex items-center gap-2 md:gap-4">
                        <button
                            onClick={() => setTheme(theme === 'midnight' ? 'titanium' : 'midnight')}
                            className={`p-2 rounded-lg border transition-all flex items-center gap-2 ${theme === 'midnight' ? 'text-amber-500 bg-slate-900 border-slate-800 hover:bg-slate-800' : 'text-blue-400 bg-slate-900 border-slate-800 hover:bg-slate-800'}`}
                        >
                            {theme === 'midnight' ? <ShieldCheck className="h-4 w-4" /> : <HardDrive className="h-4 w-4" />}
                            <span className="text-[10px] font-bold uppercase hidden sm:block">
                                {theme === 'midnight' ? 'Switch to Titanium' : 'Switch to Midnight'}
                            </span>
                        </button>

                        <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full border ${theme === 'midnight' ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                            <div className={`h-2 w-2 rounded-full animate-pulse ${technician.status === 'AVAILABLE' ? (theme === 'midnight' ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 'bg-emerald-600') : 'bg-slate-600'}`} />
                            <span className={`text-[10px] font-black uppercase tracking-widest hidden xs:block ${theme === 'midnight' ? 'text-slate-300' : 'text-slate-600'}`}>{technician.status}</span>
                            <button onClick={toggleStatus} className={`h-5 w-9 rounded-full relative transition-colors ${technician.status === 'AVAILABLE' ? 'bg-emerald-500' : (theme === 'midnight' ? 'bg-slate-700' : 'bg-slate-300')}`}>
                                <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow-sm transition-all ${technician.status === 'AVAILABLE' ? 'left-[18px]' : 'left-0.5'}`} />
                            </button>
                        </div>
                        <button className={`p-2 rounded-lg transition-colors text-slate-400 hover:text-rose-400 hover:bg-rose-950/30`} onClick={() => signOut()}>
                            <LogOut className="h-5 w-5" />
                        </button>
                    </div>
                </div>
            </div>


            <div className="container mx-auto px-3 md:px-4 py-6 md:py-8 max-w-5xl z-10 relative">
                <div className="mb-6 md:mb-10 space-y-1">
                    <h1 className="text-2xl md:text-3xl lg:text-4xl font-black text-white tracking-tight">
                        {getGreeting()}, <span className={theme === 'midnight' ? 'text-amber-500' : 'text-blue-400'}>{technician.name.split(' ')[0]}</span>
                    </h1>
                    <p className="text-slate-400 font-medium text-xs md:text-base uppercase tracking-widest">{format(new Date(), 'EEEE, MMM do, yyyy')}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
                    <Card className="bg-card border-border shadow-sm p-5 rounded-2xl flex items-center gap-5">
                        <div className={`h-12 w-12 rounded-xl flex items-center justify-center ${theme === 'midnight' ? 'bg-amber-500/10 text-amber-500' : 'bg-blue-500/10 text-blue-600'}`}><DollarSign /></div>
                        <div><p className="text-[10px] uppercase font-black text-muted-foreground">Cycle Revenue</p><p className="text-2xl font-black text-foreground">₹{todayEarnings}</p></div>
                    </Card>
                    <Card className="bg-card border-border shadow-sm p-5 rounded-2xl flex items-center gap-5">
                        <div className={`h-12 w-12 rounded-xl flex items-center justify-center ${theme === 'midnight' ? 'bg-blue-500/10 text-blue-500' : 'bg-indigo-500/10 text-indigo-600'}`}><Calendar /></div>
                        <div><p className="text-[10px] uppercase font-black text-muted-foreground">Monthly Pipeline</p><p className="text-2xl font-black text-foreground">₹{monthEarnings}</p></div>
                    </Card>
                    <Card className="bg-card border-border shadow-sm p-5 rounded-2xl flex items-center gap-5">
                        <div className={`h-12 w-12 rounded-xl flex items-center justify-center ${theme === 'midnight' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-emerald-500/10 text-emerald-600'}`}><CheckCircle /></div>
                        <div><p className="text-[10px] uppercase font-black text-muted-foreground">Resolved Tickets</p><p className="text-2xl font-black text-foreground">{completedJobs}</p></div>
                    </Card>
                </div>

                <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6 md:space-y-8">
                    <TabsList className="bg-slate-900 border border-slate-800 p-1 rounded-xl shadow-xl w-full flex h-auto">
                        <TabsTrigger value="active" className={`flex-1 py-3 rounded-lg font-bold data-[state=active]:text-white transition-all ${theme === 'midnight' ? 'data-[state=active]:bg-amber-600' : 'data-[state=active]:bg-blue-600'}`}>Active <span className="hidden xs:inline ml-1">Operations</span> ({activeJobs.length})</TabsTrigger>
                        <TabsTrigger value="history" className={`flex-1 py-3 rounded-lg font-bold data-[state=active]:text-white transition-all ${theme === 'midnight' ? 'data-[state=active]:bg-amber-600' : 'data-[state=active]:bg-blue-600'}`}>Archive</TabsTrigger>
                    </TabsList>

                    <TabsContent value="active" className="space-y-4">
                        {activeJobs.length === 0 ? (
                            <div className="text-center py-12 bg-slate-900/50 rounded-2xl border border-slate-800 border-dashed text-slate-500">No active jobs</div>
                        ) : (
                            <>
                                {/* Job Summary Cards - Hidden when one is expanded */}
                                {!expandedJobId && activeJobs.map(job => (
                                    <Card
                                        key={job.id}
                                        className="bg-slate-900 border-slate-800 shadow-2xl overflow-hidden rounded-2xl group transition-all cursor-pointer hover:border-slate-700"
                                        onClick={() => setExpandedJobId(job.id)}
                                    >
                                        <CardContent className="p-5">
                                            <div className="flex flex-col md:flex-row justify-between items-start gap-2">
                                                <div className="flex-1">
                                                    <div className="flex items-center gap-2 mb-2">
                                                        <Badge className={`${job.status === 'ASSIGNED' ? (theme === 'midnight' ? 'bg-amber-500 text-amber-950' : 'bg-blue-600 text-white') : 'bg-slate-700 text-slate-300'} font-black text-[10px] uppercase px-3 py-1`}>{job.status}</Badge>
                                                        <span className="text-[10px] text-slate-500 font-medium">Tap to open</span>
                                                    </div>
                                                    <h3 className="text-lg md:text-xl font-black text-white uppercase italic tracking-tight">{job.customer_name}</h3>
                                                    <p className="text-[10px] font-mono text-slate-500 font-bold uppercase tracking-widest">ID: {job.job_code || job.id.slice(0, 8)}</p>
                                                </div>
                                                <div className="text-left md:text-right w-full md:w-auto flex justify-between md:block items-center border-t border-slate-800 pt-2 md:border-0 md:pt-0">
                                                    <p className={`text-2xl md:text-3xl font-black ${theme === 'midnight' ? 'text-amber-500' : 'text-blue-400'}`}>₹{job.total_amount}</p>
                                                    <p className="text-[10px] font-bold text-slate-500 uppercase">{format(new Date(job.booking_date), 'h:mm a')}</p>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                ))}

                                {/* Full-Screen Job View */}
                                {expandedJobId && (() => {
                                    const job = activeJobs.find(j => j.id === expandedJobId);
                                    if (!job) return null;

                                    return (
                                        <div className="fixed inset-0 z-[60] bg-slate-950 overflow-y-auto">
                                            {/* Header */}
                                            <div className="sticky top-0 z-10 bg-slate-900 border-b border-slate-800 p-4">
                                                <div className="flex justify-between items-center">
                                                    <div className="flex items-center gap-3">
                                                        <Badge className={`${job.status === 'ASSIGNED' ? (theme === 'midnight' ? 'bg-amber-500 text-amber-950' : 'bg-blue-600 text-white') : 'bg-slate-700 text-slate-300'} font-black text-[10px] uppercase px-3 py-1`}>{job.status}</Badge>
                                                        <div>
                                                            <h2 className="text-xl font-black text-white uppercase italic">{job.customer_name}</h2>
                                                            <p className="text-[10px] font-mono text-slate-500">ID: {job.job_code || job.id.slice(0, 8)}</p>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center gap-3">
                                                        <p className={`text-3xl font-black ${theme === 'midnight' ? 'text-amber-500' : 'text-blue-400'}`}>₹{job.total_amount}</p>
                                                        <Button
                                                            variant="ghost"
                                                            size="sm"
                                                            className="text-slate-400 hover:text-white"
                                                            onClick={() => setExpandedJobId(null)}
                                                        >
                                                            <X className="h-5 w-5" />
                                                        </Button>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Job Details */}
                                            <div className="container mx-auto px-4 py-6 max-w-4xl space-y-6">
                                                {/* Contact Info */}
                                                <Card className="bg-slate-900 border-slate-800">
                                                    <CardContent className="p-5 space-y-4">
                                                        <div className="flex items-start gap-3">
                                                            <MapPin className={`h-5 w-5 mt-0.5 shrink-0 ${theme === 'midnight' ? 'text-amber-500' : 'text-blue-400'}`} />
                                                            <span className="text-slate-200 font-medium leading-relaxed">{job.customer_address}</span>
                                                        </div>
                                                        <div className="flex items-center gap-3 border-t border-slate-800 pt-4">
                                                            <Phone className={`h-4 w-4 shrink-0 ${theme === 'midnight' ? 'text-amber-500' : 'text-blue-400'}`} />
                                                            <a href={`tel:${job.customer_phone}`} className="text-blue-400 font-black hover:underline tracking-wider text-lg">{job.customer_phone}</a>
                                                        </div>
                                                        <div className="flex items-center gap-2 pt-2">
                                                            <Clock className={`h-4 w-4 ${theme === 'midnight' ? 'text-amber-500' : 'text-blue-400'}`} />
                                                            <span className="text-slate-300 font-medium">{format(new Date(job.booking_date), 'h:mm a')}</span>
                                                        </div>
                                                    </CardContent>
                                                </Card>

                                                {/* Action Buttons */}
                                                <div className="grid grid-cols-2 gap-4">
                                                    <Button
                                                        variant="outline"
                                                        className="bg-white text-slate-900 font-bold rounded-xl h-12"
                                                        onClick={() => window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(job.customer_address)}`, '_blank')}
                                                    >
                                                        <Navigation className="h-4 w-4 mr-2" />
                                                        Navigate
                                                    </Button>

                                                    {job.status === 'ASSIGNED' && (
                                                        <Button
                                                            className="bg-amber-500 text-amber-950 font-black rounded-xl h-12"
                                                            onClick={() => setVerificationJob(job)}
                                                        >
                                                            <Play className="h-4 w-4 mr-2" />
                                                            Start Job
                                                        </Button>
                                                    )}
                                                    {job.status === 'BOOKED' && (
                                                        <Button
                                                            className="bg-blue-600 text-white font-black rounded-xl h-12"
                                                            onClick={() => updateStatus(job.id, 'ASSIGNED')}
                                                        >
                                                            Accept Assignment
                                                        </Button>
                                                    )}
                                                </div>

                                                {/* IN_PROGRESS Actions */}
                                                {job.status === 'IN_PROGRESS' && (
                                                    <div className="space-y-6">
                                                        {/* Diagnosis */}
                                                        <Card className="bg-slate-900 border-slate-800">
                                                            <CardContent className="p-5 space-y-4">
                                                                <div className="flex justify-between items-start">
                                                                    <div>
                                                                        <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider">Technical Diagnosis</h3>
                                                                        <p className={`text-xs font-bold mt-1 ${theme === 'midnight' ? 'text-amber-500' : 'text-blue-400'}`}>Current Job Amount: ₹{job.total_amount}</p>
                                                                    </div>
                                                                    {selectedParts.length === 0 && (
                                                                        <Button
                                                                            variant="ghost"
                                                                            size="sm"
                                                                            className="h-7 text-[9px] text-rose-400 hover:text-rose-300 hover:bg-rose-950/50 gap-1 font-bold"
                                                                            onClick={() => handleUpdateServiceToDiagnosis(job.id)}
                                                                        >
                                                                            <RefreshCw className="h-3 w-3" /> Correct to Diagnosis (₹99)
                                                                        </Button>
                                                                    )}
                                                                </div>
                                                                <div className="flex gap-2">
                                                                    <Input
                                                                        placeholder="Enter detailed technical findings..."
                                                                        className="h-10 bg-slate-950 border-slate-700"
                                                                        value={diagnosisInput}
                                                                        onChange={(e) => setDiagnosisInput(e.target.value)}
                                                                    />
                                                                    <Button size="sm" variant="secondary" onClick={() => updateDiagnosis(job.id)} className="font-bold">Log</Button>
                                                                </div>
                                                                {job.actual_diagnosis && (
                                                                    <p className="text-xs text-amber-500 italic bg-amber-500/5 p-3 rounded border border-amber-500/20">
                                                                        Current: {job.actual_diagnosis}
                                                                    </p>
                                                                )}
                                                            </CardContent>
                                                        </Card>

                                                        {/* Pickup Info */}
                                                        {job.is_pickup && (
                                                            <Card className="bg-indigo-500/5 border-indigo-500/20">
                                                                <CardContent className="p-5 flex items-start gap-4">
                                                                    <div className="h-12 w-12 rounded-xl bg-indigo-500/20 flex items-center justify-center text-indigo-400 shrink-0">
                                                                        <MapPin className="h-6 w-6" />
                                                                    </div>
                                                                    <div className="flex-1">
                                                                        <p className="text-xs uppercase font-black text-indigo-400 mb-2">Pickup Receipt</p>
                                                                        <p className="text-base text-white font-bold">{job.laptop_model}</p>
                                                                        <p className="text-xs text-slate-400 font-mono">SN: {job.laptop_serial}</p>
                                                                        {job.pickup_notes && (
                                                                            <p className="text-xs text-slate-400 mt-3 italic border-t border-indigo-500/10 pt-2">
                                                                                Notes: {job.pickup_notes}
                                                                            </p>
                                                                        )}
                                                                    </div>
                                                                </CardContent>
                                                            </Card>
                                                        )}

                                                        {/* Action Buttons */}
                                                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                                            <Button
                                                                variant="outline"
                                                                className="bg-slate-800 text-slate-300 border-slate-700 h-12 rounded-xl font-bold"
                                                                onClick={async () => { await fetchUsedParts(job.id); setShowPartsModal(true); }}
                                                            >
                                                                <Plus className="h-4 w-4 mr-2" /> Add Parts
                                                            </Button>
                                                            {!job.is_pickup && (
                                                                <Button
                                                                    variant="outline"
                                                                    className="bg-indigo-500/10 text-indigo-400 border-indigo-500/20 h-12 rounded-xl font-bold"
                                                                    onClick={() => setShowPickupModal(true)}
                                                                >
                                                                    <MapPin className="h-4 w-4 mr-2" /> Log Pickup
                                                                </Button>
                                                            )}
                                                            <Button
                                                                variant="outline"
                                                                className="bg-slate-800 text-slate-300 border-slate-700 h-12 rounded-xl font-bold"
                                                                onClick={async () => { await fetchChecklist(job.id); setShowChecklistModal(true); }}
                                                            >
                                                                <ShieldCheck className="h-4 w-4 mr-2" /> Verify QA
                                                            </Button>
                                                        </div>

                                                        {/* Finalize Button */}
                                                        <Button
                                                            className="bg-emerald-600 text-white font-black rounded-xl h-14 w-full text-lg"
                                                            onClick={() => {
                                                                const partsTotal = selectedParts.reduce((sum, p) => sum + (Number(p.total_price) || 0), 0);
                                                                const baseServicesTotal = (job.service_items as any[]).reduce((sum, item) => sum + (Number(item.price) || 0), 0);
                                                                const serviceFee = job.service_fee || 0;
                                                                setPriceInput((baseServicesTotal + partsTotal + serviceFee).toString());
                                                                setCompletionJob(job);
                                                            }}
                                                        >
                                                            <CheckCircle2 className="h-5 w-5 mr-2" />
                                                            Finalize Service Resolution
                                                        </Button>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    );
                                })()}
                            </>
                        )}
                    </TabsContent>

                    <TabsContent value="history" className="space-y-4">
                        {historyJobs.map(job => (
                            <div key={job.id} className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex justify-between items-center text-sm">
                                <div className="flex items-center gap-3">
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${job.status === 'COMPLETED' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'}`}>{job.status === 'COMPLETED' ? <CheckCircle className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}</div>
                                    <div><p className="font-bold">{job.customer_name}</p><p className="text-[10px] text-slate-500">{format(new Date(job.created_at), 'MMM d')}</p></div>
                                </div>
                                <div className="text-right"><p className="font-bold">₹{job.total_amount}</p><Badge variant="secondary" className="text-[9px]">{job.status}</Badge></div>
                            </div>
                        ))}
                    </TabsContent>
                </Tabs>
            </div>

            {/* Bottom Nav */}
            <div className="fixed bottom-0 left-0 right-0 bg-slate-900/90 backdrop-blur-lg border-t border-slate-800 z-50 md:hidden h-16 flex justify-around items-center">
                <button onClick={() => setActiveTab('active')} className={`flex flex-col items-center gap-1 ${activeTab === 'active' ? 'text-amber-500' : 'text-slate-500'}`}><LayoutDashboard className="h-5 w-5" /><span className="text-[10px] font-bold">Jobs</span></button>
                <button onClick={() => setActiveTab('history')} className={`flex flex-col items-center gap-1 ${activeTab === 'history' ? 'text-amber-500' : 'text-slate-500'}`}><HistoryIcon className="h-5 w-5" /><span className="text-[10px] font-bold">History</span></button>
                <button onClick={() => window.open('https://wa.me/91XXXXXXXXXX', '_blank')} className="flex flex-col items-center gap-1 text-slate-500"><MessageSquare className="h-5 w-5" /><span className="text-[10px] font-bold">Support</span></button>
                <button onClick={() => toast({ title: "Coming Soon" })} className="flex flex-col items-center gap-1 text-slate-500"><Settings className="h-5 w-5" /><span className="text-[10px] font-bold">Settings</span></button>
            </div>

            {/* Modals */}
            <Dialog open={!!verificationJob} onOpenChange={(open) => {
                if (!open && showSignatureOverlay) return;
                setVerificationJob(open ? verificationJob : null);
            }}>
                <DialogContent
                    className="bg-slate-900 border-slate-800 text-slate-100 rounded-2xl w-[95vw] max-w-sm mx-auto"
                    onInteractOutside={(e) => { if (showSignatureOverlay) e.preventDefault(); }}
                >
                    <DialogHeader>
                        <DialogTitle>Start Job Verification</DialogTitle>
                        <DialogDescription className="text-slate-400">Enter the 6-digit code provided by the customer to start the job.</DialogDescription>
                    </DialogHeader>
                    <div className="py-4"><Input placeholder="000000" maxLength={6} value={enteredCode} onChange={(e) => setEnteredCode(e.target.value.replace(/\D/g, ''))} className="text-3xl tracking-[0.5em] font-mono text-center h-16 bg-slate-950 border-slate-800" /></div>
                    <DialogFooter><Button className="w-full bg-amber-500 text-amber-950 font-bold" onClick={handleStartJob} disabled={enteredCode.length !== 6}>Verify Code</Button></DialogFooter>
                </DialogContent>
            </Dialog>

            <Dialog open={showPickupModal} onOpenChange={(open) => {
                if (!open && showSignatureOverlay) return;
                setShowPickupModal(open);
            }}>
                <DialogContent
                    className="bg-slate-900 border-slate-800 text-slate-100 rounded-2xl w-[95vw] max-w-lg mx-auto"
                    onInteractOutside={(e) => { if (showSignatureOverlay) e.preventDefault(); }}
                >
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2"><MapPin className="w-5 h-5 text-indigo-400" /> Laptop Pickup Details</DialogTitle>
                        <DialogDescription className="text-slate-400">Recording details for taking the device to service center.</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-4 max-h-[70vh] overflow-y-auto pr-1">
                        <div className="space-y-1">
                            <Label className="text-xs text-slate-400">Pickup Reason <span className="text-rose-500">*</span></Label>
                            <Input value={pickupData.reason} onChange={(e) => setPickupData({ ...pickupData, reason: e.target.value })} className="h-9 bg-slate-950 border-slate-800 text-sm" placeholder="e.g. Motherboard Repair" />
                        </div>
                        <div className="space-y-1">
                            <Label className="text-xs text-slate-400">Estimated Resolution Cost (₹)</Label>
                            <Input
                                type="number"
                                value={pickupData.estimatedPrice}
                                onChange={(e) => setPickupData({ ...pickupData, estimatedPrice: e.target.value })}
                                className="h-10 bg-slate-950 border-slate-800 text-amber-500 font-black text-lg"
                                placeholder="99"
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                            <div className="space-y-1">
                                <Label className="text-xs text-slate-400">Laptop Model</Label>
                                <Input value={pickupData.model} onChange={(e) => setPickupData({ ...pickupData, model: e.target.value })} className="h-9 bg-slate-950 border-slate-800 text-sm" placeholder="e.g. Dell XPS 15" />
                            </div>
                            <div className="space-y-1">
                                <Label className="text-xs text-slate-400">Serial Number</Label>
                                <Input value={pickupData.serial} onChange={(e) => setPickupData({ ...pickupData, serial: e.target.value })} className="h-9 bg-slate-950 border-slate-800 text-sm" placeholder="SN/Service Tag" />
                            </div>
                        </div>
                        <div className="space-y-1">
                            <Label className="text-xs text-slate-400">Physical Condition / Notes</Label>
                            <Textarea value={pickupData.notes} onChange={(e) => setPickupData({ ...pickupData, notes: e.target.value })} className="bg-slate-950 border-slate-800 text-sm" placeholder="Any scratches, missing keys, etc." />
                        </div>

                        {/* Customer Signature for Pickup */}
                        <div className="space-y-1">
                            <Label className="text-xs text-slate-400">Customer Signature <span className="text-rose-500">*</span></Label>
                            {pickupSignature ? (
                                <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-3 flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                                        <span className="text-sm font-bold text-emerald-400">Signature Captured</span>
                                    </div>
                                    <Button size="sm" variant="ghost" className="text-xs text-slate-400 hover:text-white" onClick={() => setShowSignatureOverlay(true)}>Retake</Button>
                                </div>
                            ) : (
                                <Button variant="outline" className="w-full h-12 bg-slate-900 border-slate-700 border-dashed text-slate-400 hover:text-white hover:bg-slate-800" onClick={() => setShowSignatureOverlay(true)}>
                                    <PenTool className="h-4 w-4 mr-2" />
                                    Tap to Sign on Full Screen
                                </Button>
                            )}
                        </div>

                        {/* Partner Selfie */}
                        <div className="space-y-1">
                            <Label className="text-xs text-slate-400">Partner Selfie Proof <span className="text-rose-500">*</span></Label>
                            <label className={`flex items-center gap-3 p-3 bg-slate-950 border border-slate-800 border-dashed rounded-xl cursor-pointer hover:bg-slate-900 transition-colors ${!pickupSignature ? 'opacity-50 pointer-events-none' : ''}`}>
                                <div className={`h-8 w-8 rounded-full flex items-center justify-center ${pickupPhoto ? 'bg-emerald-500 text-emerald-950' : 'bg-slate-800 text-slate-400'}`}>
                                    <Camera className="h-4 w-4" />
                                </div>
                                <div className="flex-1">
                                    <p className="text-xs font-bold text-slate-300">{pickupPhoto ? "Photo Captured" : "Take Selfie"}</p>
                                    {pickupPhoto && <p className="text-[10px] text-emerald-500">Ready to upload</p>}
                                </div>
                                <input
                                    id="partner-selfie-input"
                                    type="file"
                                    accept="image/*"
                                    capture="user"
                                    className="hidden"
                                    onChange={(e) => e.target.files && setPickupPhoto(e.target.files[0])}
                                />
                            </label>
                        </div>
                    </div>
                    <DialogFooter>
                        <Button className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold" onClick={() => handlePickup(expandedJobId || activeJobs[0]?.id)} disabled={isUploading}>
                            {isUploading ? "Uploading & Saving..." : "Confirm Pickup & Share WhatsApp"}
                        </Button>
                    </DialogFooter>

                    {/* Full Screen Signature Overlay - Nested inside DialogContent to bypass interaction lock */}
                    {showSignatureOverlay && (
                        <div className="fixed inset-0 z-[100] bg-slate-950 flex flex-col">
                            <div className="p-4 bg-slate-900 border-b border-slate-800 flex justify-between items-center">
                                <div className="flex items-center gap-2">
                                    <PenTool className="text-amber-500" />
                                    <div>
                                        <h2 className="text-lg font-bold text-white leading-none">Customer Signature</h2>
                                        <p className="text-[10px] text-slate-400">Please sign in the box below</p>
                                    </div>
                                </div>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        e.stopPropagation();
                                        const canvas = document.getElementById('fullscreen-sig-canvas') as HTMLCanvasElement;
                                        if (canvas) setPickupSignature(canvas.toDataURL());
                                        setShowSignatureOverlay(false);
                                    }}
                                    className="text-slate-400"
                                >
                                    Save & Close
                                </Button>
                            </div>
                            <div className="flex-1 bg-white relative touch-none select-none">
                                <canvas
                                    id="fullscreen-sig-canvas"
                                    className="w-full h-full cursor-crosshair touch-none"
                                    onMouseDown={(e) => {
                                        const canvas = e.currentTarget;
                                        const ctx = canvas.getContext('2d');
                                        if (!ctx) return;
                                        ctx.lineWidth = 3;
                                        ctx.lineCap = 'round';
                                        ctx.strokeStyle = '#000';
                                        ctx.beginPath();
                                        ctx.moveTo(e.nativeEvent.offsetX, e.nativeEvent.offsetY);
                                        (canvas as any).isDrawing = true;
                                    }}
                                    onMouseMove={(e) => {
                                        const canvas = e.currentTarget;
                                        if (!(canvas as any).isDrawing) return;
                                        const ctx = canvas.getContext('2d');
                                        if (!ctx) return;
                                        ctx.lineTo(e.nativeEvent.offsetX, e.nativeEvent.offsetY);
                                        ctx.stroke();
                                    }}
                                    onMouseUp={(e) => {
                                        const canvas = e.currentTarget;
                                        (canvas as any).isDrawing = false;
                                    }}
                                    onTouchStart={(e) => {
                                        if (e.cancelable) e.preventDefault();
                                        const canvas = e.currentTarget;
                                        const rect = canvas.getBoundingClientRect();
                                        const touch = e.touches[0];
                                        const ctx = canvas.getContext('2d');
                                        if (!ctx) return;
                                        ctx.lineWidth = 3;
                                        ctx.lineCap = 'round';
                                        ctx.strokeStyle = '#000';
                                        ctx.beginPath();
                                        ctx.moveTo(touch.clientX - rect.left, touch.clientY - rect.top);
                                        (canvas as any).isDrawing = true;
                                    }}
                                    onTouchMove={(e) => {
                                        if (e.cancelable) e.preventDefault();
                                        const canvas = e.currentTarget;
                                        if (!(canvas as any).isDrawing) return;
                                        const rect = canvas.getBoundingClientRect();
                                        const touch = e.touches[0];
                                        const ctx = canvas.getContext('2d');
                                        if (!ctx) return;
                                        ctx.lineTo(touch.clientX - rect.left, touch.clientY - rect.top);
                                        ctx.stroke();
                                    }}
                                    onTouchEnd={(e) => {
                                        const canvas = e.currentTarget;
                                        (canvas as any).isDrawing = false;
                                    }}
                                />
                                <div className="absolute top-4 right-4 bg-slate-100/90 backdrop-blur px-3 py-1 rounded-full text-xs text-slate-500 font-bold border border-slate-200 pointer-events-none">
                                    Sign Above
                                </div>
                            </div>
                            <div className="p-4 bg-slate-900 border-t border-slate-800 grid grid-cols-2 gap-4">
                                <Button variant="outline" className="border-slate-700 text-slate-300" onClick={(e) => {
                                    e.preventDefault();
                                    e.stopPropagation();
                                    const canvas = document.getElementById('fullscreen-sig-canvas') as HTMLCanvasElement;
                                    const ctx = canvas.getContext('2d');
                                    if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
                                }}>Clear</Button>
                                <Button className="bg-emerald-600 text-white font-bold" onClick={(e) => {
                                    e.preventDefault();
                                    e.stopPropagation();
                                    const canvas = document.getElementById('fullscreen-sig-canvas') as HTMLCanvasElement;
                                    if (canvas) {
                                        setPickupSignature(canvas.toDataURL());
                                        setShowSignatureOverlay(false);
                                        toast({ title: "Signature Captured", description: "Now take the partner selfie." });
                                        setTimeout(() => {
                                            document.getElementById('partner-selfie-input')?.click();
                                        }, 500);
                                    }
                                }}>Save & Continue</Button>
                            </div>
                        </div>
                    )}
                </DialogContent>
            </Dialog>

            <Dialog open={!!completionJob} onOpenChange={() => setCompletionJob(null)}>
                <DialogContent className="bg-slate-900 border-slate-800 text-slate-100 rounded-2xl w-[95vw] max-w-md mx-auto">
                    <DialogHeader>
                        <DialogTitle>Finalize Completion</DialogTitle>
                        <DialogDescription className="text-slate-400">Review total amount and obtain customer signature to resolve this ticket.</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                        <div className="space-y-2">
                            <Label className="text-slate-400">Total Amount (₹)</Label>
                            <Input type="number" value={priceInput} onChange={(e) => setPriceInput(e.target.value)} className="text-2xl font-black h-12 bg-slate-950 border-slate-800 text-amber-500" />
                        </div>
                        <div className="space-y-2">
                            <Label className="text-slate-400">Customer Signature</Label>
                            <div className="bg-white rounded-xl h-32 relative overflow-hidden touch-none select-none">
                                <canvas
                                    id="sig-canvas"
                                    className="w-full h-full touch-none cursor-crosshair"
                                    onMouseDown={(e) => {
                                        const canvas = e.currentTarget;
                                        const ctx = canvas.getContext('2d');
                                        if (!ctx) return;
                                        ctx.beginPath();
                                        ctx.moveTo(e.nativeEvent.offsetX, e.nativeEvent.offsetY);
                                        (canvas as any).isDrawing = true;
                                    }}
                                    onMouseMove={(e) => {
                                        const canvas = e.currentTarget;
                                        if (!(canvas as any).isDrawing) return;
                                        const ctx = canvas.getContext('2d');
                                        if (!ctx) return;
                                        ctx.lineWidth = 2;
                                        ctx.lineCap = 'round';
                                        ctx.strokeStyle = '#000';
                                        ctx.lineTo(e.nativeEvent.offsetX, e.nativeEvent.offsetY);
                                        ctx.stroke();
                                    }}
                                    onMouseUp={(e) => {
                                        const canvas = e.currentTarget;
                                        (canvas as any).isDrawing = false;
                                        setSignature(canvas.toDataURL());
                                    }}
                                    onTouchStart={(e) => {
                                        if (e.cancelable) e.preventDefault();
                                        const canvas = e.currentTarget;
                                        const rect = canvas.getBoundingClientRect();
                                        const touch = e.touches[0];
                                        const ctx = canvas.getContext('2d');
                                        if (!ctx) return;
                                        ctx.beginPath();
                                        ctx.moveTo(touch.clientX - rect.left, touch.clientY - rect.top);
                                        (canvas as any).isDrawing = true;
                                    }}
                                    onTouchMove={(e) => {
                                        if (e.cancelable) e.preventDefault();
                                        const canvas = e.currentTarget;
                                        if (!(canvas as any).isDrawing) return;
                                        const rect = canvas.getBoundingClientRect();
                                        const touch = e.touches[0];
                                        const ctx = canvas.getContext('2d');
                                        if (!ctx) return;
                                        ctx.lineWidth = 2;
                                        ctx.lineCap = 'round';
                                        ctx.strokeStyle = '#000';
                                        ctx.lineTo(touch.clientX - rect.left, touch.clientY - rect.top);
                                        ctx.stroke();
                                    }}
                                    onTouchEnd={(e) => {
                                        const canvas = e.currentTarget;
                                        (canvas as any).isDrawing = false;
                                        setSignature(canvas.toDataURL());
                                    }}
                                />
                            </div>
                            <Button variant="ghost" size="sm" className="w-full text-[10px] text-slate-500" onClick={() => {
                                const canvas = document.getElementById('sig-canvas') as HTMLCanvasElement;
                                const ctx = canvas.getContext('2d');
                                if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
                                setSignature(null);
                            }}>Clear Signature</Button>
                        </div>
                    </div>
                    <DialogFooter><Button className="w-full bg-emerald-600 text-white font-bold" onClick={completeJob}>Finish & Save</Button></DialogFooter>
                </DialogContent>
            </Dialog>

            <Dialog open={showPartsModal} onOpenChange={setShowPartsModal}>
                <DialogContent className="bg-slate-900 border-slate-800 text-slate-100 rounded-2xl w-[95vw] max-w-lg mx-auto">
                    <DialogHeader>
                        <DialogTitle>Parts & Services Used</DialogTitle>
                        <DialogDescription className="text-slate-400">Add inventory parts or custom service items to adjust the final billable amount.</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                        <ScrollArea className="h-64 pr-4">
                            <div className="mb-6 space-y-4">
                                <Label className="text-[10px] uppercase font-black text-amber-500 border-b border-amber-500/20 pb-1 w-full flex">Custom Service / Repair Item</Label>
                                <div className="space-y-2 bg-slate-950 p-4 rounded-xl border border-dashed border-slate-800">
                                    <Input
                                        placeholder="Service Name (e.g. MB Repair)"
                                        className="h-8 bg-slate-900 border-slate-700 text-xs"
                                        value={customServiceName}
                                        onChange={(e) => setCustomServiceName(e.target.value)}
                                    />
                                    <div className="flex gap-2">
                                        <Input
                                            placeholder="Price for customer"
                                            type="number"
                                            className="h-8 bg-slate-900 border-slate-700 text-xs"
                                            value={customServicePrice}
                                            onChange={(e) => setCustomServicePrice(e.target.value)}
                                        />
                                        <Button size="sm" className="bg-amber-600 hover:bg-amber-500 text-amber-950 h-8 font-bold px-4" onClick={() => handleAddCustomService(activeJobs.find(j => j.status === 'IN_PROGRESS')?.id || "")}>Add</Button>
                                    </div>
                                </div>
                            </div>

                            <Label className="text-[10px] uppercase font-black text-slate-500 border-b border-slate-800 pb-1 w-full flex mb-3">Inventory Parts</Label>
                            {inventory.map(item => (
                                <div key={item.id} className="bg-slate-950 p-3 rounded-xl border border-slate-800 mb-3 flex justify-between items-center">
                                    <div className="text-xs font-bold">{item.name}<p className="text-[10px] text-slate-500">Stock: {item.stock_quantity}</p></div>
                                    <div className="flex items-center gap-3">
                                        <p className="text-xs font-black text-amber-500">₹{item.unit_price}</p>
                                        <Button size="sm" className="bg-amber-500 text-amber-950 h-7 text-[10px] font-bold" onClick={() => handleAddPart(item.id)}>Add</Button>
                                    </div>
                                </div>
                            ))}
                        </ScrollArea>
                        <div className="border-t border-slate-800 pt-4 text-xs">
                            <p className="font-black text-slate-500 uppercase mb-2">Summary</p>
                            {selectedParts.map(p => (
                                <div key={p.id} className="flex justify-between items-center py-2 border-b border-slate-800/50">
                                    <div className="flex flex-col">
                                        <span className="text-slate-300 text-[11px] font-medium">{p.name_override || p.part?.name || "Service Item"}</span>
                                        {p.is_custom_service && (
                                            <div className="flex gap-2 mt-1">
                                                <button
                                                    onClick={() => {
                                                        const np = prompt("Enter new price:", p.unit_price.toString());
                                                        if (np) handleUpdatePartPrice(p.id, p.booking_id, Number(np));
                                                    }}
                                                    className="text-[9px] text-blue-400 hover:underline"
                                                >
                                                    Update Price
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <span className="font-bold text-emerald-500">₹{p.total_price}</span>
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            className="h-7 w-7 p-0 text-slate-500 hover:text-rose-500"
                                            onClick={() => handleDeletePart(p.id, p.booking_id, p.part_id)}
                                        >
                                            <Trash2 className="h-3.5 w-3.5" />
                                        </Button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </DialogContent>
            </Dialog>

            <Dialog open={showChecklistModal} onOpenChange={setShowChecklistModal}>
                <DialogContent className="bg-slate-900 border-slate-800 text-slate-100 rounded-2xl w-[95vw] max-w-md mx-auto">
                    <DialogHeader>
                        <DialogTitle>Service Quality Assurance</DialogTitle>
                        <DialogDescription className="text-slate-400">Perform final technical checks before handing over the device.</DialogDescription>
                    </DialogHeader>
                    <div className="py-4 space-y-3">
                        {checklistItems.map((item, idx) => (
                            <div key={idx} className="flex items-center gap-3 bg-slate-950 p-3 rounded-xl border border-slate-800" onClick={() => toggleChecklistItem(idx)}>
                                <Checkbox checked={item.is_completed} className="border-slate-700 data-[state=checked]:bg-emerald-500" />
                                <span className={`text-sm ${item.is_completed ? 'line-through text-slate-500' : ''}`}>{item.item_text}</span>
                            </div>
                        ))}
                    </div>
                    <DialogFooter><Button className="w-full bg-emerald-600 text-white font-bold" onClick={() => setShowChecklistModal(false)}>Save</Button></DialogFooter>
                </DialogContent>
            </Dialog>
        </div >
    );
};

export default PartnerPanel;
