import { Professional } from "@/types/db";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, MapPin, Briefcase, Trash2, Edit } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface ProfessionalCardProps {
    professional: Professional;
    onUpdate: () => void;
}

export function ProfessionalCard({ professional, onUpdate }: ProfessionalCardProps) {
    const { toast } = useToast();

    const toggleAvailability = async () => {
        const { error } = await (supabase as any)
            .from('professionals')
            .update({ is_available: !professional.is_available })
            .eq('id', professional.id);

        if (error) {
            toast({ title: "Error", description: "Failed to update availability", variant: "destructive" });
        } else {
            onUpdate();
        }
    };

    return (
        <Card className="overflow-hidden bg-white/50 backdrop-blur-sm border-slate-200">
            <CardContent className="p-0">
                <div className="flex flex-col sm:flex-row">
                    <div className="w-full sm:w-32 h-32 relative">
                        <img
                            src={professional.image || "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=100&h=100&fit=crop"}
                            alt={professional.name}
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute top-2 left-2">
                            <Badge variant={professional.is_available ? "default" : "destructive"} className="text-[10px] h-5">
                                {professional.is_available ? "Available" : "Busy"}
                            </Badge>
                        </div>
                    </div>
                    <div className="flex-1 p-4">
                        <div className="flex justify-between items-start">
                            <div>
                                <h3 className="font-bold text-slate-800">{professional.name}</h3>
                                <div className="flex items-center text-xs text-amber-500 mt-0.5">
                                    <Star className="h-3 w-3 fill-current mr-1" />
                                    <span className="font-medium">{professional.rating}</span>
                                    <span className="text-slate-400 ml-1">({professional.reviews} reviews)</span>
                                </div>
                            </div>
                            <div className="flex gap-1">
                                <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-blue-600">
                                    <Edit className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-red-600">
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-2 mt-3">
                            <div className="flex items-center text-xs text-slate-500">
                                <Briefcase className="h-3 w-3 mr-1.5 opacity-70" />
                                {professional.experience}
                            </div>
                            <div className="flex items-center text-xs text-slate-500">
                                <MapPin className="h-3 w-3 mr-1.5 opacity-70" />
                                {professional.distance}
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-1 mt-3">
                            {professional.expertise?.map((skill, i) => (
                                <Badge key={i} variant="secondary" className="text-[9px] p-0 font-bold uppercase text-slate-400">
                                    {skill}
                                </Badge>
                            ))}
                        </div>

                        <Button
                            variant="outline"
                            size="sm"
                            className="w-full mt-4 h-8 text-xs font-medium"
                            onClick={toggleAvailability}
                        >
                            {professional.is_available ? "Mark as Busy" : "Mark as Available"}
                        </Button>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
