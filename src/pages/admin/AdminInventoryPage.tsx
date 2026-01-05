import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { InventoryItem } from "@/types/db";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search, Package, AlertTriangle, Edit2, Trash2 } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";

export default function AdminInventoryPage() {
    const { toast } = useToast();
    const [items, setItems] = useState<InventoryItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [isAddOpen, setIsAddOpen] = useState(false);
    const [newItem, setNewItem] = useState({ name: "", sku: "", category: "", stock_quantity: 0, unit_price: 0 });

    useEffect(() => {
        fetchInventory();
    }, []);

    const fetchInventory = async () => {
        setLoading(true);
        const { data } = await supabase.from('inventory_items' as any).select('*').order('name');
        if (data) setItems(data as InventoryItem[]);
        setLoading(false);
    };

    const handleAddItem = async () => {
        const { error } = await supabase.from('inventory_items' as any).insert([newItem]);
        if (!error) {
            toast({ title: "Success", description: "Item added to inventory." });
            setIsAddOpen(false);
            fetchInventory();
        }
    };

    const filteredItems = items.filter(item =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.sku?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                    <Package className="w-5 h-5" /> Spare Parts Inventory
                </h2>
                <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
                    <DialogTrigger asChild>
                        <Button className="gap-2 bg-blue-600 hover:bg-blue-700">
                            <Plus className="w-4 h-4" /> Add Item
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader><DialogTitle>Add New Spare Part</DialogTitle></DialogHeader>
                        <div className="space-y-4 pt-4">
                            <Input placeholder="Item Name (e.g., 512GB NVMe SSD)" value={newItem.name} onChange={e => setNewItem({ ...newItem, name: e.target.value })} />
                            <Input placeholder="SKU / Model Number" value={newItem.sku} onChange={e => setNewItem({ ...newItem, sku: e.target.value })} />
                            <Input placeholder="Category" value={newItem.category} onChange={e => setNewItem({ ...newItem, category: e.target.value })} />
                            <div className="grid grid-cols-2 gap-4">
                                <Input type="number" placeholder="Stock" value={newItem.stock_quantity} onChange={e => setNewItem({ ...newItem, stock_quantity: parseInt(e.target.value) })} />
                                <Input type="number" placeholder="Price (₹)" value={newItem.unit_price} onChange={e => setNewItem({ ...newItem, unit_price: parseFloat(e.target.value) })} />
                            </div>
                            <Button className="w-full" onClick={handleAddItem}>Save Item</Button>
                        </div>
                    </DialogContent>
                </Dialog>
            </div>

            <div className="flex gap-4 bg-white p-4 rounded-xl border shadow-sm">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <Input
                        placeholder="Search inventory..."
                        className="pl-10"
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
                <Table>
                    <TableHeader className="bg-slate-50">
                        <TableRow>
                            <TableHead>Part Name</TableHead>
                            <TableHead>SKU</TableHead>
                            <TableHead>Category</TableHead>
                            <TableHead>Stock</TableHead>
                            <TableHead>Unit Price</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {loading ? (
                            <TableRow><TableCell colSpan={6} className="text-center py-10">Loading...</TableCell></TableRow>
                        ) : filteredItems.length === 0 ? (
                            <TableRow><TableCell colSpan={6} className="text-center py-10">No parts found</TableCell></TableRow>
                        ) : (
                            filteredItems.map((item) => (
                                <TableRow key={item.id}>
                                    <TableCell className="font-medium">{item.name}</TableCell>
                                    <TableCell className="text-xs font-mono">{item.sku || 'N/A'}</TableCell>
                                    <TableCell>{item.category}</TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            {item.stock_quantity}
                                            {item.stock_quantity < 5 && (
                                                <AlertTriangle className="w-3 h-3 text-amber-500" />
                                            )}
                                        </div>
                                    </TableCell>
                                    <TableCell>₹{item.unit_price}</TableCell>
                                    <TableCell className="text-right">
                                        <div className="flex justify-end gap-2">
                                            <Button variant="ghost" size="sm"><Edit2 className="w-4 h-4" /></Button>
                                            <Button variant="ghost" size="sm" className="text-red-500"><Trash2 className="w-4 h-4" /></Button>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}
