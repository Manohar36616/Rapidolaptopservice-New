import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { RateCard } from "@/types/db";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    DialogFooter,
} from "@/components/ui/dialog";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Plus, Search, Save, Trash2, Edit2, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function RateCardManager() {
    const { toast } = useToast();
    const [rateCards, setRateCards] = useState<RateCard[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

    // New Rate State
    const [newRate, setNewRate] = useState<Partial<RateCard>>({
        category: "Hardware",
        job_title: "",
        description: "",
        customer_price: 0,
        technician_rate: 0,
        is_active_customer: true,
        is_active_technician: true
    });

    // Edit State
    const [editingId, setEditingId] = useState<string | null>(null);
    const [editForm, setEditForm] = useState<Partial<RateCard>>({});

    useEffect(() => {
        fetchRateCards();
    }, []);

    async function fetchRateCards() {
        setLoading(true);
        const { data, error } = await supabase
            .from('rate_cards')
            .select('*')
            .order('category', { ascending: true });

        if (error) {
            console.error("Error fetching rate cards:", error);
            toast({ title: "Error", description: "Failed to load rate cards", variant: "destructive" });
        } else {
            setRateCards(data as RateCard[]);
        }
        setLoading(false);
    }

    async function handleAddRate() {
        if (!newRate.job_title || !newRate.customer_price) {
            toast({ title: "Missing Fields", description: "Please fill in Job Title and Price", variant: "destructive" });
            return;
        }

        const { data, error } = await supabase
            .from('rate_cards')
            .insert(newRate)
            .select();

        if (error) {
            toast({ title: "Error", description: error.message, variant: "destructive" });
        } else {
            toast({ title: "Success", description: "New rate card added." });
            setRateCards([...rateCards, data[0] as RateCard]);
            setIsAddDialogOpen(false);
            setNewRate({
                category: "Hardware",
                job_title: "",
                description: "",
                customer_price: 0,
                technician_rate: 0,
                is_active_customer: true,
                is_active_technician: true
            });
        }
    }

    async function handleDelete(id: string) {
        const { error } = await supabase.from('rate_cards').delete().eq('id', id);
        if (error) {
            toast({ title: "Delete Failed", description: error.message, variant: "destructive" });
        } else {
            setRateCards(rateCards.filter(r => r.id !== id));
            toast({ title: "Deleted", description: "Rate card removed." });
        }
    }

    async function handleToggle(id: string, field: 'is_active_customer' | 'is_active_technician', currentValue: boolean) {
        // Optimistic update
        setRateCards(rateCards.map(r => r.id === id ? { ...r, [field]: !currentValue } : r));

        const { error } = await supabase.from('rate_cards').update({ [field]: !currentValue }).eq('id', id);
        if (error) {
            // Revert on error
            setRateCards(rateCards.map(r => r.id === id ? { ...r, [field]: currentValue } : r));
            toast({ title: "Update Failed", variant: "destructive" });
        }
    }

    function startEdit(card: RateCard) {
        setEditingId(card.id);
        setEditForm(card);
    }

    function cancelEdit() {
        setEditingId(null);
        setEditForm({});
    }

    async function saveEdit(id: string) {
        const { error } = await supabase.from('rate_cards').update(editForm).eq('id', id);

        if (error) {
            toast({ title: "Save Failed", description: error.message, variant: "destructive" });
        } else {
            setRateCards(rateCards.map(r => r.id === id ? { ...r, ...editForm } : r));
            setEditingId(null);
            toast({ title: "Saved", description: "Rate card updated." });
        }
    }

    const filteredCards = rateCards.filter(card =>
        card.job_title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        card.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-white p-4 rounded-xl border shadow-sm">
                <div className="relative w-full md:w-96">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <Input
                        placeholder="Search services..."
                        className="pl-10 bg-slate-50 border-slate-200"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                    <DialogTrigger asChild>
                        <Button className="w-full md:w-auto bg-slate-900 hover:bg-slate-800 gap-2">
                            <Plus className="w-4 h-4" /> Add New Rate
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Add Service Rate</DialogTitle>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-xs font-medium">Category</label>
                                    <Select
                                        value={newRate.category}
                                        onValueChange={(val) => setNewRate({ ...newRate, category: val })}
                                    >
                                        <SelectTrigger><SelectValue /></SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="Hardware">Hardware</SelectItem>
                                            <SelectItem value="Software">Software</SelectItem>
                                            <SelectItem value="Service">Service</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-medium">Service Name</label>
                                    <Input
                                        value={newRate.job_title}
                                        onChange={(e) => setNewRate({ ...newRate, job_title: e.target.value })}
                                        placeholder="e.g. Screen Replacement"
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-medium">Description</label>
                                <Input
                                    value={newRate.description}
                                    onChange={(e) => setNewRate({ ...newRate, description: e.target.value })}
                                    placeholder="Brief details about the job"
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-xs font-medium">Cust. Price (₹)</label>
                                    <Input
                                        type="number"
                                        value={newRate.customer_price}
                                        onChange={(e) => setNewRate({ ...newRate, customer_price: parseFloat(e.target.value) })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-medium">Tech. Rate (₹)</label>
                                    <Input
                                        type="number"
                                        value={newRate.technician_rate}
                                        onChange={(e) => setNewRate({ ...newRate, technician_rate: parseFloat(e.target.value) })}
                                    />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4 pt-2">
                                <div className="flex items-center justify-between border p-3 rounded-lg">
                                    <span className="text-xs font-medium">Show to Customer</span>
                                    <Switch
                                        checked={newRate.is_active_customer}
                                        onCheckedChange={(c) => setNewRate({ ...newRate, is_active_customer: c })}
                                    />
                                </div>
                                <div className="flex items-center justify-between border p-3 rounded-lg">
                                    <span className="text-xs font-medium">Show to Tech</span>
                                    <Switch
                                        checked={newRate.is_active_technician}
                                        onCheckedChange={(c) => setNewRate({ ...newRate, is_active_technician: c })}
                                    />
                                </div>
                            </div>
                        </div>
                        <DialogFooter>
                            <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>Cancel</Button>
                            <Button onClick={handleAddRate}>Create Service</Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>

            <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
                <Table>
                    <TableHeader className="bg-slate-50/50">
                        <TableRow>
                            <TableHead className="font-bold">Service Info</TableHead>
                            <TableHead className="font-bold">Pricing (₹)</TableHead>
                            <TableHead className="font-bold">Visibility</TableHead>
                            <TableHead className="font-bold text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {loading ? (
                            <TableRow>
                                <TableCell colSpan={4} className="text-center py-10 text-slate-400">Loading rates...</TableCell>
                            </TableRow>
                        ) : filteredCards.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={4} className="text-center py-10 text-slate-400">No services found. Add one to get started.</TableCell>
                            </TableRow>
                        ) : (
                            filteredCards.map((card) => (
                                <TableRow key={card.id} className="hover:bg-slate-50/50">
                                    {editingId === card.id ? (
                                        // EDIT MODE ROW
                                        <>
                                            <TableCell className="w-[40%]">
                                                <div className="space-y-2">
                                                    <Input
                                                        value={editForm.job_title}
                                                        onChange={(e) => setEditForm({ ...editForm, job_title: e.target.value })}
                                                        className="h-8 font-bold"
                                                    />
                                                    <Input
                                                        value={editForm.description}
                                                        onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                                                        className="h-7 text-xs"
                                                    />
                                                    <Select
                                                        value={editForm.category}
                                                        onValueChange={(val) => setEditForm({ ...editForm, category: val })}
                                                    >
                                                        <SelectTrigger className="h-7 w-32"><SelectValue /></SelectTrigger>
                                                        <SelectContent>
                                                            <SelectItem value="Hardware">Hardware</SelectItem>
                                                            <SelectItem value="Software">Software</SelectItem>
                                                            <SelectItem value="Service">Service</SelectItem>
                                                        </SelectContent>
                                                    </Select>
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <div className="space-y-2">
                                                    <div className="flex items-center gap-2">
                                                        <span className="text-[10px] text-slate-400 w-8">Cust:</span>
                                                        <Input
                                                            type="number"
                                                            value={editForm.customer_price}
                                                            onChange={(e) => setEditForm({ ...editForm, customer_price: parseFloat(e.target.value) })}
                                                            className="h-7 w-20"
                                                        />
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <span className="text-[10px] text-slate-400 w-8">Tech:</span>
                                                        <Input
                                                            type="number"
                                                            value={editForm.technician_rate}
                                                            onChange={(e) => setEditForm({ ...editForm, technician_rate: parseFloat(e.target.value) })}
                                                            className="h-7 w-20"
                                                        />
                                                    </div>
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <div className="space-y-2">
                                                    <div className="flex items-center gap-2">
                                                        <Switch checked={editForm.is_active_customer} onCheckedChange={(c) => setEditForm({ ...editForm, is_active_customer: c })} />
                                                        <span className="text-xs">Cust.</span>
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <Switch checked={editForm.is_active_technician} onCheckedChange={(c) => setEditForm({ ...editForm, is_active_technician: c })} />
                                                        <span className="text-xs">Tech</span>
                                                    </div>
                                                </div>
                                            </TableCell>
                                            <TableCell className="text-right align-top pt-4">
                                                <div className="flex justify-end gap-2">
                                                    <Button size="sm" onClick={() => saveEdit(card.id)} className="bg-emerald-600 hover:bg-emerald-700 h-8 w-8 p-0">
                                                        <Save className="w-4 h-4" />
                                                    </Button>
                                                    <Button size="sm" variant="outline" onClick={cancelEdit} className="h-8 w-8 p-0">
                                                        <X className="w-4 h-4" />
                                                    </Button>
                                                </div>
                                            </TableCell>
                                        </>
                                    ) : (
                                        // VIEW MODE ROW
                                        <>
                                            <TableCell>
                                                <div className="space-y-1">
                                                    <div className="flex items-center gap-2">
                                                        <p className="font-bold text-slate-900">{card.job_title}</p>
                                                        <Badge variant="outline" className="text-[10px] h-5">{card.category}</Badge>
                                                    </div>
                                                    <p className="text-xs text-slate-500">{card.description || "No description provided"}</p>
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <div className="space-y-1">
                                                    <p className="text-sm font-medium text-slate-700">Cust: <span className="font-bold">₹{card.customer_price}</span></p>
                                                    <p className="text-xs text-slate-500">Tech: ₹{card.technician_rate}</p>
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <div className="space-y-2">
                                                    <div className="flex items-center gap-2">
                                                        <Switch
                                                            checked={card.is_active_customer}
                                                            onCheckedChange={(c) => handleToggle(card.id, 'is_active_customer', card.is_active_customer)}
                                                        />
                                                        <span className={`text-xs ${card.is_active_customer ? 'text-emerald-600 font-medium' : 'text-slate-400'}`}>Customer</span>
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <Switch
                                                            checked={card.is_active_technician}
                                                            onCheckedChange={(c) => handleToggle(card.id, 'is_active_technician', card.is_active_technician)}
                                                        />
                                                        <span className={`text-xs ${card.is_active_technician ? 'text-blue-600 font-medium' : 'text-slate-400'}`}>Technician</span>
                                                    </div>
                                                </div>
                                            </TableCell>
                                            <TableCell className="text-right">
                                                <div className="flex justify-end gap-2">
                                                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0" onClick={() => startEdit(card)}>
                                                        <Edit2 className="w-4 h-4 text-slate-400 hover:text-blue-600" />
                                                    </Button>
                                                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0" onClick={() => handleDelete(card.id)}>
                                                        <Trash2 className="w-4 h-4 text-slate-400 hover:text-red-500" />
                                                    </Button>
                                                </div>
                                            </TableCell>
                                        </>
                                    )}
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}
