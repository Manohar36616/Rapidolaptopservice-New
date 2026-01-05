import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Booking, Technician } from "@/types/db";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from "@/components/ui/table";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetDescription
} from "@/components/ui/sheet";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
    Search,
    Filter,
    MoreVertical,
    User,
    Calendar,
    MapPin,
    CheckCircle2,
    Edit2,
    Save,
    X,
    Download,
    RotateCcw,
    Printer,
    History,
    MessageSquare,
    Activity,
    PackageSearch,
    Wallet,
    ShieldCheck,
    Trash2,
    Trash
} from "lucide-react";
import { format } from "date-fns";
import { useToast } from "@/hooks/use-toast";

const STATUS_COLORS: Record<string, string> = {
    BOOKED: "bg-amber-100 text-amber-700 border-amber-200",
    ASSIGNED: "bg-blue-100 text-blue-700 border-blue-200",
    IN_PROGRESS: "bg-indigo-100 text-indigo-700 border-indigo-200",
    COMPLETED: "bg-emerald-100 text-emerald-700 border-emerald-200",
    CANCELLED: "bg-rose-100 text-rose-700 border-rose-200",
};

import { useSearchParams } from "react-router-dom";

interface AdminBookingsPageProps {
    onlyUnassigned?: boolean;
}

export default function AdminBookingsPage({ onlyUnassigned = false }: AdminBookingsPageProps) {
    const { toast } = useToast();
    const [searchParams] = useSearchParams();
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [filteredBookings, setFilteredBookings] = useState<Booking[]>([]);
    const [technicians, setTechnicians] = useState<Technician[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState(searchParams.get("search") || "");
    const [statusFilter, setStatusFilter] = useState("all");
    const [dateFilter, setDateFilter] = useState<{ start: string; end: string }>({ start: "", end: "" });
    const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
    const [isSheetOpen, setIsSheetOpen] = useState(false);
    const [comments, setComments] = useState<any[]>([]);
    const [newComment, setNewComment] = useState("");
    const [checklist, setChecklist] = useState<any[]>([]);
    const [availableParts, setAvailableParts] = useState<any[]>([]);
    const [usedParts, setUsedParts] = useState<any[]>([]);
    const [spareCostPrice, setSpareCostPrice] = useState("");
    const [customServiceName, setCustomServiceName] = useState("");
    const [customServicePrice, setCustomServicePrice] = useState("");

    useEffect(() => {
        if (selectedBooking && isSheetOpen) {
            fetchComments(selectedBooking.id);
            fetchUsedParts(selectedBooking.id);
            fetchAvailableParts();
            fetchChecklist(selectedBooking.id);
        }
    }, [selectedBooking, isSheetOpen]);

    const fetchAvailableParts = async () => {
        const { data } = await supabase.from('inventory_items' as any).select('*').gt('stock_quantity', 0);
        if (data) setAvailableParts(data);
    };

    const fetchUsedParts = async (bookingId: string) => {
        const { data } = await supabase.from('booking_parts' as any).select('*, part:inventory_items(*)').eq('booking_id', bookingId);
        if (data) {
            setUsedParts(data);
            // Re-fetch booking to get updated total_amount from trigger
            fetchBookings();
        }
    };

    const handleAddPart = async (partId: string) => {
        if (!selectedBooking) return;
        const part = availableParts.find(p => p.id === partId);
        if (!part) return;

        const cost = parseFloat(spareCostPrice) || 0;

        // Add to booking
        const { error: partError } = await supabase.from('booking_parts' as any).insert([{
            booking_id: selectedBooking.id,
            part_id: partId,
            quantity: 1,
            unit_price: part.unit_price,
            cost_price: cost,
            total_price: part.unit_price
        }]);

        if (!partError) {
            // Decrement stock
            await supabase.rpc('decrement_inventory', { item_id: partId, amount: 1 });
            setSpareCostPrice("");
            fetchUsedParts(selectedBooking.id);
            fetchAvailableParts();
            toast({ title: "Part Added", description: `${part.name} added to job.` });
        }
    };

    const handleAddCustomService = async () => {
        if (!selectedBooking || !customServiceName || !customServicePrice) return;

        const { error } = await supabase.from('booking_parts' as any).insert([{
            booking_id: selectedBooking.id,
            name_override: customServiceName,
            is_custom_service: true,
            quantity: 1,
            unit_price: Number(customServicePrice),
            total_price: Number(customServicePrice),
            cost_price: 0
        }]);

        if (!error) {
            toast({ title: "Service Added" });
            setCustomServiceName("");
            setCustomServicePrice("");
            fetchUsedParts(selectedBooking.id);
        } else {
            toast({ title: "Error", description: error.message, variant: "destructive" });
        }
    };

    const handleRemovePart = async (partId: string) => {
        const part = usedParts.find(up => up.id === partId);
        const { error } = await (supabase as any).from('booking_parts').delete().eq('id', partId);
        if (!error) {
            if (part && !part.is_custom_service && part.part_id) {
                await (supabase as any).rpc('increment_inventory', { item_id: part.part_id, amount: 1 });
            }
            if (selectedBooking) fetchUsedParts(selectedBooking.id);
            toast({ title: "Part Removed" });
        }
    };

    const fetchComments = async (bookingId: string) => {
        const { data } = await supabase.from('booking_comments' as any).select('*').eq('booking_id', bookingId).order('created_at', { ascending: false });
        if (data) setComments(data);
    };

    const fetchChecklist = async (bookingId: string) => {
        const { data } = await supabase.from('booking_checklists' as any).select('*').eq('booking_id', bookingId).order('created_at', { ascending: true });
        if (data) setChecklist(data);
    };

    const handleAddComment = async () => {
        if (!newComment.trim() || !selectedBooking) return;
        const { error } = await supabase.from('booking_comments' as any).insert([{
            booking_id: selectedBooking.id,
            comment: newComment,
            admin_id: (await supabase.auth.getUser()).data.user?.id
        }]);
        if (!error) {
            setNewComment("");
            fetchComments(selectedBooking.id);
        }
    };

    useEffect(() => {
        fetchBookings();
        fetchTechnicians();

        const techChannel = supabase
            .channel('admin_tech_updates')
            .on('postgres_changes', { event: '*', schema: 'public', table: 'technicians' }, () => {
                fetchTechnicians();
            })
            .subscribe();

        const bookingChannel = supabase
            .channel('admin_bookings_updates')
            .on('postgres_changes', { event: '*', schema: 'public', table: 'bookings' }, () => {
                fetchBookings();
            })
            .subscribe();

        return () => {
            supabase.removeChannel(techChannel);
            supabase.removeChannel(bookingChannel);
        };
    }, []);

    useEffect(() => {
        let result = bookings;
        if (searchTerm) {
            const lowerTerm = searchTerm.toLowerCase();
            result = result.filter(b =>
                (b.customer_name && b.customer_name.toLowerCase().includes(lowerTerm)) ||
                (b.job_id && b.job_id.toLowerCase().includes(lowerTerm)) ||
                (b.job_code && b.job_code.toLowerCase().includes(lowerTerm)) ||
                (b.customer_phone && b.customer_phone.includes(searchTerm)) ||
                (b.service_items?.[0]?.name && b.service_items[0].name.toLowerCase().includes(lowerTerm))
            );
        }
        if (statusFilter !== "all" && !onlyUnassigned) {
            result = result.filter(b => b.status === statusFilter);
        }
        if (onlyUnassigned) {
            result = result.filter(b => b.status === 'BOOKED' || !b.technician_id);
        }
        if (dateFilter.start) {
            result = result.filter(b => b.booking_date && new Date(b.booking_date) >= new Date(dateFilter.start));
        }
        if (dateFilter.end) {
            const endDate = new Date(dateFilter.end);
            endDate.setHours(23, 59, 59, 999);
            result = result.filter(b => b.booking_date && new Date(b.booking_date) <= endDate);
        }
        setFilteredBookings(result);
    }, [searchTerm, statusFilter, dateFilter, bookings]);

    async function fetchBookings() {
        setLoading(true);
        const { data, error } = await supabase
            .from('bookings')
            .select('*')
            .order('created_at', { ascending: false });
        if (data) setBookings(data as Booking[]);
        setLoading(false);
    }

    async function fetchTechnicians() {
        const { data } = await supabase.from('technicians').select('*').eq('active', true);
        if (data) setTechnicians(data as Technician[]);
    }

    const updateBookingStatus = async (bookingId: string, newStatus: string) => {
        const { error } = await supabase.from('bookings').update({ status: newStatus as any }).eq('id', bookingId);
        if (!error) {
            setBookings(prev => prev.map(b => b.id === bookingId ? { ...b, status: newStatus as any } : b));
            toast({ title: "Status Updated", description: `Booking is now ${newStatus}.` });
        }
    };

    const assignTechnician = async (bookingId: string, techId: string) => {
        const technician = technicians.find(p => p.id === techId);
        if (!technician) return;

        const { error } = await supabase.from('bookings').update({
            technician_id: techId,
            professional_name: technician.name,
            status: 'ASSIGNED' as any
        }).eq('id', bookingId);

        if (!error) {
            setBookings(prev => prev.map(b => b.id === bookingId ? {
                ...b,
                technician_id: techId,
                professional_name: technician.name,
                status: 'ASSIGNED'
            } : b));
            toast({ title: "Technician Assigned", description: `${technician.name} is on the job.` });
        }
    };

    const [isEditingAmount, setIsEditingAmount] = useState(false);
    const [editedAmount, setEditedAmount] = useState("");
    const [isEditingCustomer, setIsEditingCustomer] = useState(false);
    const [editedCustomer, setEditedCustomer] = useState({ name: "", phone: "", email: "" });
    const [isEditingAddress, setIsEditingAddress] = useState(false);
    const [editedAddress, setEditedAddress] = useState("");

    const handleUpdateDetails = async (bookingId: string, updates: Partial<Booking>) => {
        const { error } = await supabase.from('bookings').update(updates).eq('id', bookingId);
        if (!error) {
            setBookings(prev => prev.map(b => b.id === bookingId ? { ...b, ...updates } : b));
            if (selectedBooking && selectedBooking.id === bookingId) {
                setSelectedBooking({ ...selectedBooking, ...updates });
            }
            toast({ title: "Updated", description: "Booking details updated successfully." });
        }
    };

    const handleManageClick = (booking: Booking) => {
        setSelectedBooking(booking);
        setEditedAmount(booking.total_amount?.toString() || "");
        setEditedCustomer({
            name: booking.customer_name || "",
            phone: booking.customer_phone || "",
            email: booking.customer_email || ""
        });
        setEditedAddress(booking.customer_address || "");
        setIsEditingCustomer(false);
        setIsEditingAddress(false);
        setIsEditingAmount(false);
        setIsSheetOpen(true);
        fetchChecklist(booking.id);
    };

    const generateInvoice = (booking: Booking) => {
        const win = window.open('', '_blank');
        if (!win) return;

        const subtotal = booking.total_amount / 1.18;
        const gst = booking.total_amount - subtotal;

        const html = `
            <html>
                <head>
                    <title>Invoice - ${booking.job_code || booking.job_id}</title>
                    <style>
                        body { font-family: sans-serif; padding: 40px; color: #333; }
                        .header { display: flex; justify-content: space-between; border-bottom: 2px solid #eee; padding-bottom: 20px; }
                        .logo { font-size: 24px; font-weight: bold; color: #2563eb; }
                        .invoice-info { text-align: right; }
                        .customer-info { margin-top: 40px; display: grid; grid-template-cols: 1fr 1fr; gap: 40px; }
                        table { width: 100%; border-collapse: collapse; margin-top: 40px; }
                        th { background: #f8fafc; text-align: left; padding: 12px; border-bottom: 1px solid #ddd; }
                        td { padding: 12px; border-bottom: 1px solid #eee; }
                        .totals { margin-top: 40px; width: 300px; margin-left: auto; }
                        .totals div { display: flex; justify-content: space-between; padding: 8px 0; }
                        .grand-total { font-weight: bold; font-size: 18px; border-top: 2px solid #eee; margin-top: 10px; padding-top: 10px; }
                        .footer { margin-top: 60px; font-size: 12px; color: #666; text-align: center; }
                    </style>
                </head>
                <body>
                    <div class="header">
                        <div class="logo">RapidoLaptop Service</div>
                        <div class="invoice-info">
                            <h2 style="margin: 0">INVOICE</h2>
                            <p>#INV-${booking.job_code || booking.job_id.slice(0, 8)}</p>
                            <p>Date: ${format(new Date(), 'PPP')}</p>
                        </div>
                    </div>

                    <div class="customer-info">
                        <div>
                            <strong>Billed To:</strong>
                            <p>${booking.customer_name}<br>${booking.customer_phone}<br>${booking.customer_address}</p>
                        </div>
                        <div style="text-align: right">
                            <strong>Service Partner:</strong>
                            <p>${booking.professional_name || 'Rapido Support Team'}</p>
                        </div>
                    </div>

                    <table>
                        <thead>
                            <tr>
                                <th>Description</th>
                                <th>Quantity</th>
                                <th>Amount</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>${booking.service_items?.[0]?.name || 'Base Service Fee'}</td>
                                <td>1</td>
                                <td>₹${(booking.service_fee || 49).toFixed(2)}</td>
                            </tr>
                            ${usedParts.map(item => `
                                <tr>
                                    <td>${item.name_override || item.part?.name || 'Spare Part'}</td>
                                    <td>${item.quantity || 1}</td>
                                    <td>₹${item.total_price.toFixed(2)}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>

                    <div class="totals">
                        <div><span>Subtotal</span> <span>₹${subtotal.toFixed(2)}</span></div>
                        <div><span>GST (18%)</span> <span>₹${gst.toFixed(2)}</span></div>
                        <div class="grand-total"><span>Total</span> <span>₹${booking.total_amount.toFixed(2)}</span></div>
                    </div>

                    <div class="footer">
                        <p>Thank you for choosing RapidoLaptop! This is a computer-generated invoice.</p>
                        <p>RapidoLaptop Service Center | Hyderabad | Miyapur | Kukatpally</p>
                    </div>

                    <script>
                        window.onload = function() { window.print(); }
                    </script>
                </body>
            </html>
        `;

        win.document.write(html);
        win.document.close();
    };

    const handleExport = () => {
        const headers = ["Booking ID", "Date", "Customer Name", "Phone", "Service", "Technician", "Status", "Total Amount"];
        const csvContent = [
            headers.join(","),
            ...bookings.map(b => [
                b.job_code || b.job_id,
                b.booking_date ? format(new Date(b.booking_date), 'yyyy-MM-dd') : '',
                `"${b.customer_name}"`,
                b.customer_phone,
                `"${b.service_items?.[0]?.name || 'Service'}"`,
                b.professional_name || "Unassigned",
                b.status,
                b.total_amount || 0
            ].join(","))
        ].join("\n");

        const blob = new Blob(["\uFEFF" + csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.setAttribute("download", "bookings_export.csv");
        document.body.appendChild(link);
        link.click();
        setTimeout(() => {
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
        }, 100);
    };

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
            <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold text-slate-800">
                    {onlyUnassigned ? 'New Bookings (Unassigned)' : 'All Bookings'}
                </h2>
                <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={handleExport} className="gap-2 bg-slate-50 border-emerald-200 text-emerald-700 hover:bg-emerald-50">
                        <Download className="w-4 h-4" /> Export CSV
                    </Button>
                    <Button variant="outline" size="sm" onClick={fetchBookings} className="gap-2 bg-slate-50">
                        <RotateCcw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} /> Sync
                    </Button>
                </div>
            </div>

            {/* Filters */}
            <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-white p-4 rounded-xl border shadow-sm">
                <div className="relative w-full md:w-96">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <Input
                        placeholder="Search bookings..."
                        className="pl-10 bg-slate-50 border-slate-200"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="flex flex-col md:flex-row gap-3 w-full md:w-auto items-center">
                    <div className="flex items-center gap-2">
                        <Input
                            type="date"
                            className="w-36 bg-slate-50 border-slate-200 text-xs"
                            value={dateFilter.start}
                            onChange={(e) => setDateFilter(prev => ({ ...prev, start: e.target.value }))}
                        />
                        <span className="text-slate-400">-</span>
                        <Input
                            type="date"
                            className="w-36 bg-slate-50 border-slate-200 text-xs"
                            value={dateFilter.end}
                            onChange={(e) => setDateFilter(prev => ({ ...prev, end: e.target.value }))}
                        />
                    </div>
                    {!onlyUnassigned && (
                        <div className="flex items-center gap-3 w-full md:w-auto">
                            <Filter className="w-4 h-4 text-slate-500" />
                            <Select value={statusFilter} onValueChange={setStatusFilter}>
                                <SelectTrigger className="w-full md:w-40 border-slate-200">
                                    <SelectValue placeholder="Status" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">All Statuses</SelectItem>
                                    <SelectItem value="BOOKED">Booked</SelectItem>
                                    <SelectItem value="ASSIGNED">Assigned</SelectItem>
                                    <SelectItem value="IN_PROGRESS">In Progress</SelectItem>
                                    <SelectItem value="COMPLETED">Completed</SelectItem>
                                    <SelectItem value="CANCELLED">Cancelled</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    )}
                </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
                <Table>
                    <TableHeader className="bg-slate-50/50">
                        <TableRow>
                            <TableHead className="font-bold py-4">Job Info</TableHead>
                            <TableHead className="font-bold">Customer</TableHead>
                            <TableHead className="font-bold">Schedule</TableHead>
                            <TableHead className="font-bold">Assignment</TableHead>
                            <TableHead className="font-bold">Status</TableHead>
                            <TableHead className="font-bold text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {loading ? (
                            <TableRow>
                                <TableCell colSpan={6} className="text-center py-20 text-slate-400">Loading bookings...</TableCell>
                            </TableRow>
                        ) : filteredBookings.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={6} className="text-center py-20 text-slate-400">No bookings match your filters</TableCell>
                            </TableRow>
                        ) : (
                            filteredBookings.map((booking) => (
                                <TableRow key={booking.id} className="hover:bg-slate-50/50 transition-colors">
                                    <TableCell className="py-4">
                                        <div className="space-y-1">
                                            <p className="font-bold text-slate-900">{booking.service_items[0]?.name || "Repair"}</p>
                                            <div className="flex flex-col gap-1">
                                                <div className="flex items-center gap-1">
                                                    <Badge variant="outline" className="text-[10px] font-mono w-fit">{booking.job_id || booking.job_code}</Badge>
                                                    {booking.job_start_code && (
                                                        <Badge variant="secondary" className="text-[10px] bg-emerald-50 text-emerald-700 border-emerald-100 flex items-center gap-1 h-5">
                                                            <ShieldCheck className="w-2.5 h-2.5" /> code: {booking.job_start_code}
                                                        </Badge>
                                                    )}
                                                </div>
                                                <span className="text-[10px] text-slate-400">
                                                    Booked: {format(new Date(booking.created_at), 'dd MMM yyyy, hh:mm a')}
                                                </span>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="space-y-0.5">
                                            <p className="font-medium text-slate-900">{booking.customer_name}</p>
                                            <p className="text-xs text-slate-500">{booking.customer_phone}</p>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="text-sm">
                                            <p className="font-medium text-slate-700">{booking.booking_date && format(new Date(booking.booking_date), 'MMM dd')}</p>
                                            <p className="text-xs text-slate-500">{booking.time_slot}</p>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Select
                                            value={booking.technician_id || "unassigned"}
                                            onValueChange={(val) => assignTechnician(booking.id, val)}
                                        >
                                            <SelectTrigger className={`w-36 h-8 text-xs ${!booking.technician_id ? 'border-amber-200 bg-amber-50 text-amber-700' : 'bg-white'}`}>
                                                <SelectValue placeholder="Assign Tech" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="unassigned" disabled>Select Technician</SelectItem>
                                                {technicians.map(tech => (
                                                    <SelectItem key={tech.id} value={tech.id} className="flex justify-between items-center w-full">
                                                        <div className="flex items-center gap-2">
                                                            <div className={`h-2 w-2 rounded-full ${tech.status === 'AVAILABLE' ? 'bg-emerald-500 shadow-[0_0_5px_rgba(16,185,129,0.5)]' :
                                                                tech.status === 'BUSY' ? 'bg-amber-500' : 'bg-slate-300'}`} />
                                                            <span>{tech.name}</span>
                                                        </div>
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </TableCell>
                                    <TableCell>
                                        <Select value={booking.status} onValueChange={(val) => updateBookingStatus(booking.id, val)}>
                                            <SelectTrigger className={`w-32 h-8 text-xs font-bold border-none shadow-none ${STATUS_COLORS[booking.status]} bg-opacity-50`}>
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="BOOKED">BOOKED</SelectItem>
                                                <SelectItem value="ASSIGNED">ASSIGNED</SelectItem>
                                                <SelectItem value="IN_PROGRESS">IN PROGRESS</SelectItem>
                                                <SelectItem value="COMPLETED">COMPLETED</SelectItem>
                                                <SelectItem value="CANCELLED">CANCELLED</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="ghost" size="icon" onClick={() => handleManageClick(booking)}>
                                            <MoreVertical className="w-4 h-4 text-slate-400" />
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </div>

            {/* Shared Sheet for Booking Details */}
            <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
                <SheetContent className="sm:max-w-md overflow-y-auto">
                    {selectedBooking && (
                        <div className="space-y-8 py-4">
                            <SheetHeader>
                                <div className="flex justify-between items-start">
                                    <div className="space-y-1">
                                        <Badge className={STATUS_COLORS[selectedBooking.status]}>
                                            {selectedBooking.status.toUpperCase()}
                                        </Badge>
                                        {(selectedBooking.job_start_code || selectedBooking.job_code) && (
                                            <div className="flex items-center gap-2 mt-1 bg-slate-100 px-2 py-1 rounded border border-slate-200">
                                                <ShieldCheck className="w-3 h-3 text-emerald-600" />
                                                <span className="text-xs font-mono font-bold text-slate-700 tracking-wider">
                                                    Start Code: {selectedBooking.job_start_code || selectedBooking.job_code?.slice(-4)}
                                                </span>
                                            </div>
                                        )}
                                    </div>
                                    <p className="text-xs font-mono text-slate-400">ID: {selectedBooking.job_id || selectedBooking.job_code}</p>
                                </div>
                                <SheetTitle className="text-2xl pt-2">
                                    {selectedBooking.service_items[0]?.name || "General Repair"}
                                </SheetTitle>
                                <SheetDescription>
                                    Booking created on {format(new Date(selectedBooking.created_at), 'PPP')}
                                </SheetDescription>
                            </SheetHeader>

                            <div className="space-y-6">
                                {/* Customer Info */}
                                <section className="space-y-3">
                                    <div className="flex justify-between items-center">
                                        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                            <User className="w-3 h-3" /> Customer Information
                                        </h4>
                                        {!isEditingCustomer ? (
                                            <Button variant="ghost" size="sm" className="h-6 w-6 p-0" onClick={() => setIsEditingCustomer(true)}>
                                                <Edit2 className="w-3 h-3 text-slate-400" />
                                            </Button>
                                        ) : (
                                            <div className="flex gap-1">
                                                <Button variant="ghost" size="sm" className="h-6 w-6 p-0 hover:bg-emerald-50 hover:text-emerald-600"
                                                    onClick={() => {
                                                        handleUpdateDetails(selectedBooking.id, {
                                                            customer_name: editedCustomer.name,
                                                            customer_phone: editedCustomer.phone,
                                                            customer_email: editedCustomer.email
                                                        });
                                                        setIsEditingCustomer(false);
                                                    }}
                                                >
                                                    <Save className="w-3 h-3" />
                                                </Button>
                                                <Button variant="ghost" size="sm" className="h-6 w-6 p-0 hover:bg-rose-50 hover:text-rose-600" onClick={() => setIsEditingCustomer(false)}>
                                                    <X className="w-3 h-3" />
                                                </Button>
                                            </div>
                                        )}
                                    </div>
                                    <div className="bg-slate-50 p-4 rounded-xl space-y-2">
                                        {!isEditingCustomer ? (
                                            <>
                                                <p className="font-bold text-slate-900">{selectedBooking.customer_name}</p>
                                                <p className="text-sm text-slate-600">{selectedBooking.customer_phone}</p>
                                                <p className="text-sm text-slate-600">{selectedBooking.customer_email || "No email provided"}</p>
                                            </>
                                        ) : (
                                            <div className="space-y-2">
                                                <Input value={editedCustomer.name} onChange={e => setEditedCustomer({ ...editedCustomer, name: e.target.value })} placeholder="Name" className="h-8 bg-white" />
                                                <Input value={editedCustomer.phone} onChange={e => setEditedCustomer({ ...editedCustomer, phone: e.target.value })} placeholder="Phone" className="h-8 bg-white" />
                                                <Input value={editedCustomer.email} onChange={e => setEditedCustomer({ ...editedCustomer, email: e.target.value })} placeholder="Email" className="h-8 bg-white" />
                                            </div>
                                        )}
                                    </div>
                                </section>

                                {/* Address Section */}
                                <section className="space-y-3">
                                    <div className="flex justify-between items-center">
                                        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                            <MapPin className="w-3 h-3" /> Address
                                        </h4>
                                        <Button variant="ghost" size="sm" className="h-6 w-6 p-0" onClick={() => setIsEditingAddress(!isEditingAddress)}>
                                            <Edit2 className="w-3 h-3 text-slate-400" />
                                        </Button>
                                    </div>
                                    <div className="bg-slate-50 p-4 rounded-xl">
                                        {!isEditingAddress ? (
                                            <p className="text-sm font-medium text-slate-700">{selectedBooking.customer_address}</p>
                                        ) : (
                                            <div className="space-y-2">
                                                <Textarea value={editedAddress} onChange={e => setEditedAddress(e.target.value)} className="min-h-[80px] bg-white" />
                                                <Button size="sm" onClick={() => {
                                                    handleUpdateDetails(selectedBooking.id, { customer_address: editedAddress });
                                                    setIsEditingAddress(false);
                                                }}>Save Address</Button>
                                            </div>
                                        )}
                                    </div>
                                </section>

                                {/* Field Diagnosis & Pickup */}
                                {(selectedBooking.actual_diagnosis || selectedBooking.is_pickup) && (
                                    <section className="space-y-3 pt-2">
                                        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                            <Search className="w-3 h-3" /> Field Diagnosis & Pickup
                                        </h4>
                                        <div className="bg-slate-50 p-4 rounded-xl space-y-3">
                                            {selectedBooking.actual_diagnosis && (
                                                <div className="bg-amber-50/50 border border-amber-100 p-3 rounded-lg">
                                                    <p className="text-[10px] uppercase font-black text-amber-600 mb-1 leading-none">Real Issue Found</p>
                                                    <p className="text-sm text-slate-800 font-medium italic">"{selectedBooking.actual_diagnosis}"</p>
                                                </div>
                                            )}
                                            {selectedBooking.is_pickup && (
                                                <div className="bg-indigo-50/50 border border-indigo-100 p-3 rounded-lg space-y-3">
                                                    <div className="flex items-start gap-2">
                                                        <MapPin className="w-4 h-4 text-indigo-500 mt-0.5" />
                                                        <div className="flex-1">
                                                            <div className="flex justify-between items-start">
                                                                <p className="text-[10px] uppercase font-black text-indigo-600 mb-1 leading-none">Pickup Receipt</p>
                                                            </div>
                                                            <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs">
                                                                <div>
                                                                    <span className="text-slate-500 block text-[10px]">Model</span>
                                                                    <span className="font-bold text-slate-800">{selectedBooking.laptop_model}</span>
                                                                </div>
                                                                <div>
                                                                    <span className="text-slate-500 block text-[10px]">Serial</span>
                                                                    <span className="font-mono text-slate-700">{selectedBooking.laptop_serial}</span>
                                                                </div>
                                                                <div className="col-span-2 pt-1">
                                                                    <span className="text-slate-500 block text-[10px]">Pickup Reason</span>
                                                                    <span className="font-medium text-slate-800">{selectedBooking.pickup_reason || "None specified"}</span>
                                                                </div>
                                                            </div>

                                                            {selectedBooking.pickup_notes && (
                                                                <p className="text-[10px] text-slate-500 mt-2 italic border-t border-indigo-100 pt-1">Notes: {selectedBooking.pickup_notes}</p>
                                                            )}
                                                        </div>
                                                    </div>

                                                    {/* Proofs Section */}
                                                    {(selectedBooking.pickup_signature || selectedBooking.pickup_photo_url) && (
                                                        <div className="grid grid-cols-2 gap-3 pt-2 border-t border-indigo-100">
                                                            {selectedBooking.pickup_signature && (
                                                                <div>
                                                                    <p className="text-[9px] uppercase font-bold text-indigo-400 mb-1">Customer Signature</p>
                                                                    <div className="bg-white rounded border border-indigo-100 p-1 h-16 flex items-center justify-center">
                                                                        <img src={selectedBooking.pickup_signature} alt="Client Sig" className="max-h-full max-w-full object-contain" />
                                                                    </div>
                                                                </div>
                                                            )}
                                                            {selectedBooking.pickup_photo_url && (
                                                                <div>
                                                                    <p className="text-[9px] uppercase font-bold text-indigo-400 mb-1">Partner Proof</p>
                                                                    <div className="relative group bg-white rounded border border-indigo-100 p-1 h-16 flex items-center justify-center overflow-hidden cursor-pointer" onClick={() => window.open(selectedBooking.pickup_photo_url, '_blank')}>
                                                                        <img src={selectedBooking.pickup_photo_url} alt="Partner" className="h-full w-full object-cover rounded-sm" />
                                                                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                                                                            <Search className="w-4 h-4 text-white" />
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            )}
                                                        </div>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    </section>
                                )}

                                {/* Internal Comments */}
                                <section className="space-y-3">
                                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                        <MessageSquare className="w-3 h-3" /> Internal Support Notes
                                    </h4>
                                    <div className="space-y-3">
                                        <div className="flex gap-2">
                                            <Input
                                                placeholder="Add private note..."
                                                value={newComment}
                                                onChange={e => setNewComment(e.target.value)}
                                                className="h-8 text-sm"
                                            />
                                            <Button size="sm" variant="outline" className="h-8" onClick={handleAddComment}>Add</Button>
                                        </div>
                                        <div className="space-y-2 max-h-32 overflow-y-auto pr-2">
                                            {comments.map(c => (
                                                <div key={c.id} className="text-xs bg-slate-50 p-2 rounded border-l-2 border-blue-400">
                                                    <p className="text-slate-600 italic">"{c.comment}"</p>
                                                    <span className="text-[9px] text-slate-400">{format(new Date(c.created_at), 'dd MMM, hh:mm a')}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </section>
                            </div>

                            {/* Payment Section */}
                            <section className="pt-4 border-t space-y-4">
                                <div className="flex justify-between items-center px-1">
                                    <span className="font-bold text-slate-900 border-b-2 border-slate-100">Financials</span>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        className="h-8 bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100 gap-2"
                                        onClick={() => generateInvoice(selectedBooking)}
                                    >
                                        <Printer className="w-3.5 h-3.5" /> Generate Invoice
                                    </Button>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-slate-600">Total Amount</span>
                                    {isEditingAmount ? (
                                        <div className="flex gap-2">
                                            <Input value={editedAmount} onChange={e => setEditedAmount(e.target.value)} className="w-24 h-8" />
                                            <Button size="sm" className="h-8" onClick={() => {
                                                handleUpdateDetails(selectedBooking.id, { total_amount: parseFloat(editedAmount) });
                                                setIsEditingAmount(false);
                                            }}>Save</Button>
                                        </div>
                                    ) : (
                                        <div className="flex items-center gap-2">
                                            <span className="text-xl font-black text-slate-900">₹{selectedBooking.total_amount || 0}</span>
                                            <Button variant="ghost" size="sm" className="h-6 px-2 text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50" onClick={() => setIsEditingAmount(true)}>Edit</Button>
                                        </div>
                                    )}
                                </div>
                            </section>

                            {/* Spare Parts Usage */}
                            <section className="space-y-3 pt-4 border-t">
                                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                    <PackageSearch className="w-3 h-3" /> Spare Parts & Components
                                </h4>
                                <div className="space-y-3">
                                    <div className="flex gap-2 mb-4 p-3 bg-amber-50 rounded-lg border border-amber-100 flex-col">
                                        <p className="text-[10px] font-black text-amber-600 uppercase mb-2">Add Custom Service / Repair Item</p>
                                        <div className="flex gap-2">
                                            <Input
                                                placeholder="Service Name"
                                                className="flex-1 h-8 text-xs bg-white"
                                                value={customServiceName}
                                                onChange={e => setCustomServiceName(e.target.value)}
                                            />
                                            <Input
                                                placeholder="Price"
                                                type="number"
                                                className="w-20 h-8 text-xs bg-white"
                                                value={customServicePrice}
                                                onChange={e => setCustomServicePrice(e.target.value)}
                                            />
                                            <Button size="sm" className="h-8 bg-amber-600 text-white" onClick={handleAddCustomService}>Add</Button>
                                        </div>
                                    </div>

                                    <div className="flex gap-2">
                                        <div className="flex-1">
                                            <Select onValueChange={(val) => handleAddPart(val)} >
                                                <SelectTrigger className="h-8 text-xs bg-slate-50 w-full">
                                                    <SelectValue placeholder="Add inventory part..." />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {availableParts.map(part => (
                                                        <SelectItem key={part.id} value={part.id}>
                                                            {part.name} - ₹{part.unit_price} (Stock: {part.stock_quantity})
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        </div>
                                        <div className="flex flex-col gap-1">
                                            <Label className="text-[10px] text-slate-400 pl-1">Actual Cost Price</Label>
                                            <Input
                                                placeholder="Cost"
                                                type="number"
                                                className="w-20 h-8 text-xs border-indigo-200 bg-indigo-50"
                                                value={spareCostPrice}
                                                onChange={e => setSpareCostPrice(e.target.value)}
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        {usedParts.map(up => (
                                            <div key={up.id} className="bg-white rounded-lg border border-slate-100 overflow-hidden shadow-sm">
                                                <div className="p-3 flex justify-between items-center text-xs">
                                                    <div>
                                                        <span className="font-bold text-slate-900">{up.name_override || up.part?.name || "Unknown Item"}</span>
                                                        {up.is_custom_service && <Badge variant="outline" className="ml-2 text-[8px] h-3 px-1 border-amber-200 text-amber-600">SERVICE</Badge>}
                                                    </div>
                                                    <span className="font-black text-slate-900 font-mono">₹{up.unit_price}</span>
                                                </div>
                                                <div className="bg-slate-50/50 border-t border-slate-50 p-2 flex items-center justify-between gap-4">
                                                    <div className="flex items-center gap-2">
                                                        <Label className="text-[9px] font-black text-slate-400 uppercase tracking-tighter">Actual Cost (For Profit)</Label>
                                                        <Input
                                                            type="number"
                                                            defaultValue={up.cost_price || 0}
                                                            className="w-20 h-6 text-[10px] font-mono border-rose-100 bg-white"
                                                            onBlur={async (e) => {
                                                                const newCost = parseFloat(e.target.value);
                                                                const { error } = await supabase.from('booking_parts' as any).update({ cost_price: newCost }).eq('id', up.id);
                                                                if (!error) fetchUsedParts(selectedBooking.id);
                                                            }}
                                                        />
                                                    </div>
                                                    <div className="text-[10px] font-bold text-emerald-600">
                                                        Net: ₹{up.unit_price - (up.cost_price || 0)}
                                                    </div>
                                                    <Button
                                                        variant="ghost"
                                                        size="sm"
                                                        className="h-6 w-6 p-0 text-slate-300 hover:text-rose-500"
                                                        onClick={() => handleRemovePart(up.id)}
                                                    >
                                                        <Trash2 className="w-3 h-3" />
                                                    </Button>
                                                </div>
                                            </div>
                                        ))}
                                        {usedParts.length === 0 && (
                                            <p className="text-[10px] text-slate-400 italic text-center py-2">No spare parts recorded.</p>
                                        )}
                                    </div>
                                </div>
                            </section>

                            {/* Payout Breakdown */}
                            <section className="space-y-3 pt-4 border-t bg-indigo-50/50 -mx-6 px-6 py-4">
                                <h4 className="text-xs font-bold text-indigo-400 uppercase tracking-widest flex items-center gap-2">
                                    <Wallet className="w-3 h-3" /> Payout Breakdown
                                </h4>
                                {(() => {
                                    const tech = technicians.find(t => t.id === selectedBooking.technician_id);
                                    const totalSpareCost = usedParts.reduce((sum, p) => sum + (p.cost_price || 0), 0);
                                    const netProfit = (selectedBooking.total_amount || 0) - totalSpareCost;
                                    const serviceType = selectedBooking.service_type || "General Service";

                                    let techPayout = 0;
                                    let isAdminFixed = false;
                                    let calculationLabel = "";

                                    if (tech?.payout_mode === 'FIXED') {
                                        const fixedRate = tech.fixed_rates?.[serviceType] || 0;
                                        techPayout = fixedRate;
                                        isAdminFixed = true;
                                        calculationLabel = `Fixed (${serviceType})`;
                                    } else {
                                        const commission = tech?.commission_percentage || 45;
                                        techPayout = netProfit * (commission / 100);
                                        calculationLabel = `Share (${commission}%)`;
                                    }

                                    const adminShare = netProfit - techPayout;

                                    return (
                                        <div className="space-y-2">
                                            <div className="flex justify-between text-xs">
                                                <span className="text-slate-500">Service Revenue</span>
                                                <span className="font-medium text-slate-900">₹{selectedBooking.total_amount || 0} ({serviceType})</span>
                                            </div>
                                            <div className="flex justify-between text-xs">
                                                <span className="text-slate-500">Actual Spare Costs</span>
                                                <span className="font-medium text-rose-600">- ₹{totalSpareCost}</span>
                                            </div>
                                            <div className="flex justify-between text-xs border-t border-indigo-100 pt-1">
                                                <span className="font-bold text-slate-700">Net Job Profit</span>
                                                <span className="font-bold text-slate-900">₹{netProfit}</span>
                                            </div>
                                            <div className="grid grid-cols-2 gap-2 mt-3">
                                                <div className="bg-white p-2 rounded border border-indigo-100 shadow-sm relative overflow-hidden">
                                                    {isAdminFixed && <div className="absolute top-0 right-0 bg-indigo-600 text-white text-[7px] px-1 font-bold italic tracking-tighter">FIXED</div>}
                                                    <p className="text-[9px] uppercase font-bold text-indigo-400">Tech {calculationLabel}</p>
                                                    <p className="text-lg font-black text-indigo-600 mt-1">₹{techPayout.toFixed(0)}</p>
                                                </div>
                                                <div className="bg-white p-2 rounded border border-emerald-100 shadow-sm">
                                                    <p className="text-[9px] uppercase font-bold text-emerald-400">Admin Share</p>
                                                    <p className="text-lg font-black text-emerald-600 mt-1">₹{adminShare.toFixed(0)}</p>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })()}
                            </section>

                            {/* Field Service Quality */}
                            <section className="space-y-4 pt-4 border-t">
                                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                    <ShieldCheck className="w-3 h-3 text-emerald-500" /> Field Service Quality
                                </h4>

                                {checklist.length > 0 && (
                                    <div className="space-y-2 bg-slate-50 p-3 rounded-xl">
                                        <p className="text-[10px] font-black text-slate-400 uppercase">Checklist Results</p>
                                        {checklist.map((item, idx) => (
                                            <div key={idx} className="flex items-center gap-2 text-xs text-slate-600">
                                                {item.is_completed ? <CheckCircle2 className="w-3 h-3 text-emerald-500" /> : <X className="w-3 h-3 text-slate-300" />}
                                                <span className={item.is_completed ? "" : "text-slate-400"}>{item.item_text}</span>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {selectedBooking.digital_signature && (
                                    <div className="space-y-2">
                                        <p className="text-[10px] font-black text-slate-400 uppercase">Customer Signature</p>
                                        <div className="bg-white border rounded-xl p-2">
                                            <img src={selectedBooking.digital_signature} alt="Customer Signature" className="max-h-20 mx-auto" />
                                        </div>
                                    </div>
                                )}
                            </section>

                            {/* Audit Trail */}
                            <section className="space-y-3 pt-4 border-t">
                                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                    <History className="w-3 h-3" /> Job Audit Trail
                                </h4>
                                <div className="space-y-1">
                                    <div className="flex items-start gap-3 p-2 rounded-lg hover:bg-slate-50 border border-transparent hover:border-slate-100 transition-all">
                                        <div className="mt-1 p-1 bg-emerald-100 rounded-full">
                                            <Activity className="w-2.5 h-2.5 text-emerald-600" />
                                        </div>
                                        <div>
                                            <p className="text-xs font-medium text-slate-900">Booking Initialized</p>
                                            <p className="text-[10px] text-slate-500">System logged at {format(new Date(selectedBooking.created_at), 'hh:mm a')}</p>
                                        </div>
                                    </div>
                                </div>
                            </section>

                            <div className="pt-6 space-y-3">
                                {selectedBooking.status !== 'COMPLETED' && (
                                    <Button
                                        className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-black h-12 flex items-center justify-center gap-2 rounded-xl shadow-lg shadow-emerald-200 uppercase tracking-wider"
                                        onClick={async () => {
                                            const { data: { user } } = await supabase.auth.getUser();
                                            handleUpdateDetails(selectedBooking.id, {
                                                status: 'COMPLETED',
                                                finalized_at: new Date().toISOString(),
                                                finalized_by_admin: user?.id
                                            });
                                        }}
                                    >
                                        <CheckCircle2 className="w-5 h-5" /> Close Call (Finalize Job)
                                    </Button>
                                )}
                                <Button variant="outline" className="w-full h-11 rounded-xl" onClick={() => setIsSheetOpen(false)}>
                                    Close Panel
                                </Button>
                            </div>
                        </div>
                    )}
                </SheetContent>
            </Sheet>
        </div>
    );
}
