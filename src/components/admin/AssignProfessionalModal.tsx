import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { Professional } from "@/types/db";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";

interface AssignProfessionalModalProps {
    bookingId: string;
    professionalId?: string;
    professionalName?: string;
    isOpen: boolean;
    onClose: () => void;
    onAssigned: () => void;
}

export function AssignProfessionalModal({
    bookingId,
    professionalId,
    professionalName,
    isOpen,
    onClose,
    onAssigned
}: AssignProfessionalModalProps) {
    const [professionals, setProfessionals] = useState<Professional[]>([]);
    const [selectedProfId, setSelectedProfId] = useState<string>(professionalId || "");
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(false);
    const { toast } = useToast();

    useEffect(() => {
        if (isOpen) {
            fetchProfessionals();
            setSelectedProfId(professionalId || "");
        }
    }, [isOpen, professionalId]);

    const fetchProfessionals = async () => {
        setFetching(true);
        const { data, error } = await supabase
            .from('professionals')
            .select('*')
            .eq('is_available', true);

        if (error) {
            toast({ title: "Error", description: "Failed to fetch professionals", variant: "destructive" });
        } else {
            setProfessionals(data as Professional[]);
        }
        setFetching(false);
    };

    const handleAssign = async () => {
        if (!selectedProfId) return;

        setLoading(true);
        const selectedProf = professionals.find(p => p.id === selectedProfId);

        const { error } = await supabase
            .from('bookings')
            .update({
                professional_id: selectedProfId,
                professional_name: selectedProf?.name || "Assigned Partner",
                status: 'confirmed'
            })
            .eq('id', bookingId);

        if (error) {
            toast({ title: "Error", description: "Failed to assign professional", variant: "destructive" });
        } else {
            toast({ title: "Success", description: `Assigned to ${selectedProf?.name}` });
            onAssigned();
            onClose();
        }
        setLoading(false);
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Assign Professional</DialogTitle>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="grid gap-2">
                        <Label htmlFor="professional">Select Technician</Label>
                        <Select
                            value={selectedProfId}
                            onValueChange={setSelectedProfId}
                            disabled={fetching || loading}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder={fetching ? "Loading..." : "Select a professional"} />
                            </SelectTrigger>
                            <SelectContent>
                                {professionals.map((prof) => (
                                    <SelectItem key={prof.id} value={prof.id}>
                                        {prof.name} ({prof.rating}★)
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={onClose} disabled={loading}>Cancel</Button>
                    <Button onClick={handleAssign} disabled={!selectedProfId || loading}>
                        {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Assign Now
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
