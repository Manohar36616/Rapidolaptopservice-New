import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Laptop, Battery, Wrench, Keyboard, Monitor, ArrowRight, ArrowLeft, Calendar, MapPin, CheckCircle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

interface BookingWizardModalProps {
    isOpen: boolean;
    onClose: () => void;
    defaultService?: string;
    preselectedBrand?: string;
}

const services = [
    { id: "screen", name: "Screen Replacement", icon: Monitor, price: "From ₹3500" },
    { id: "battery", name: "Battery Issue", icon: Battery, price: "From ₹2500" },
    { id: "keyboard", name: "Keyboard Repair", icon: Keyboard, price: "From ₹1200" },
    { id: "software", name: "Software / OS", icon: Laptop, price: "From ₹499" },
    { id: "hinge", name: "Hinge/Body Repair", icon: Wrench, price: "From ₹1500" },
    { id: "general", name: "General Service", icon: Wrench, price: "₹499" },
];

const brands = ["Dell", "HP", "Lenovo", "Asus", "Acer", "Apple", "MSI", "Samsung"];

const timeSlots = ["10:00 AM", "12:00 PM", "2:00 PM", "4:00 PM", "6:00 PM"];

export default function BookingWizardModal({ isOpen, onClose, defaultService, preselectedBrand }: BookingWizardModalProps) {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        service: defaultService || "",
        brand: preselectedBrand || "",
        model: "",
        date: "",
        time: "",
        name: "",
        phone: "",
        address: "",
        lat: null as number | null,
        lng: null as number | null
    });
    const { toast } = useToast();
    const [isLocating, setIsLocating] = useState(false);

    const nextStep = () => setStep(prev => prev + 1);
    const prevStep = () => setStep(prev => prev - 1);

    const handleServiceSelect = (id: string) => {
        setFormData(prev => ({ ...prev, service: id }));
        // If brand is preselected, we skip brand selection (Step 2 in generic flow)
        // Generic: Service (1) -> Brand (2) -> Time (3)
        // Brand Page: Model (1) -> Service (2) -> Time (3)
        // This is tricky. Let's unify step numbers logic in render?
        // Or jump.
        if (preselectedBrand) {
            setStep(3); // Jump to Time
        } else {
            nextStep();
        }
    };

    const handleModelSubmit = () => {
        if (formData.model) nextStep();
    };

    const handleBrandSelect = (brand: string) => {
        setFormData(prev => ({ ...prev, brand }));
        nextStep();
    };

    const handleSlotSelect = (time: string) => {
        setFormData(prev => ({ ...prev, time, date: "Today/Tomorrow" })); // Simplified for speed
        nextStep();
    };

    const handleDetectLocation = () => {
        if (!navigator.geolocation) {
            toast({
                title: "Error",
                description: "Geolocation is not supported by your browser",
                variant: "destructive",
            });
            return;
        }

        setIsLocating(true);
        navigator.geolocation.getCurrentPosition(
            async (position) => {
                try {
                    const { latitude, longitude } = position.coords;
                    const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
                    const data = await response.json();

                    if (data.display_name) {
                        setFormData(prev => ({
                            ...prev,
                            address: data.display_name,
                            lat: latitude,
                            lng: longitude
                        }));
                        toast({
                            title: "Location Detected",
                            description: "Address updated successfully",
                        });
                    }
                } catch (error) {
                    toast({
                        title: "Error",
                        description: "Failed to fetch address details",
                        variant: "destructive",
                    });
                } finally {
                    setIsLocating(false);
                }
            },
            (error) => {
                console.error("Geolocation error:", error);
                toast({
                    title: "Location Error",
                    description: "Please enable location services to use this feature",
                    variant: "destructive",
                });
                setIsLocating(false);
            }
        );
    };

    const handleSubmit = async () => {
        const serviceObj = services.find(s => s.id === formData.service);
        const serviceName = serviceObj?.name || formData.service;
        const servicePrice = serviceObj?.price || "0";
        // Parse price: "From ₹3500" -> 3500
        const numericPrice = parseInt(servicePrice.replace(/[^0-9]/g, '')) || 0;

        // Generate Job Code (Simple random 6-digit)
        const jobCode = Math.floor(100000 + Math.random() * 900000).toString();

        // 1. Save to Supabase (Fire and forget, or await?)
        // Better to await so we don't lose data if browser closes generic tab too fast
        // But for UX speed, maybe parallel? Let's await with a short timeout? 
        // Or just standard await, it should be fast.

        try {
            const { error } = await supabase.from('bookings').insert({
                job_code: jobCode,
                customer_name: formData.name,
                customer_phone: formData.phone,
                customer_address: formData.address,
                service_items: [{
                    id: formData.service,
                    name: serviceName,
                    price: numericPrice,
                    brand: formData.brand,
                    model: formData.model
                }],
                payment_method: 'cash_on_delivery', // Default
                subtotal: numericPrice,
                service_fee: 0,
                gst_amount: 0,
                total_amount: numericPrice,
                status: 'pending',
                time_slot: `${formData.date} - ${formData.time}`,
                booking_date: new Date().toISOString(), // captured time
            });

            if (error) {
                console.error("Booking save error:", error);
                // Don't block user from WhatsApp if DB fails
            }
        } catch (err) {
            console.error("Booking save exception:", err);
        }

        let msgText = `*New Booking Request*\n\n` +
            `🆔 Job: ${jobCode}\n` +
            `🛠 Service: ${serviceName}\n` +
            `💻 Brand: ${formData.brand}\n` +
            (formData.model ? `🔢 Model: ${formData.model}\n` : "") +
            `📅 Slot: ${formData.date} @ ${formData.time}\n` +
            `📍 Address: ${formData.address}\n` +
            `👤 Name: ${formData.name}\n` +
            `💰 Est. Price: ${servicePrice}\n`;

        if (formData.lat && formData.lng) {
            msgText += `\n🗺 Google Maps: https://www.google.com/maps?q=${formData.lat},${formData.lng}\n`;
        }

        msgText += `\nPlease confirm my appointment.`;

        const message = encodeURIComponent(msgText);
        window.open(`https://wa.me/919346583393?text=${message}`, "_blank");
        onClose();

        toast({
            title: "Request Received!",
            description: "Opening WhatsApp to finalize details...",
            duration: 3000,
        });
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-md p-0 overflow-hidden bg-white max-h-[90vh] overflow-y-auto">
                <div className="bg-slate-900 p-4 text-white flex justify-between items-center">
                    <div className="flex items-center gap-2">
                        {step > 1 && <Button variant="ghost" size="icon" onClick={prevStep} className="h-8 w-8 text-white hover:bg-slate-800"><ArrowLeft className="h-4 w-4" /></Button>}
                        <DialogTitle className="text-lg font-semibold">
                            {preselectedBrand ? (
                                <>
                                    {step === 1 && "Enter Model Number"}
                                    {step === 2 && "Select Issue"}
                                    {step === 3 && "Pick a Time"}
                                    {step === 4 && "Your Details"}
                                </>
                            ) : (
                                <>
                                    {step === 1 && "Select Issue"}
                                    {step === 2 && "Select Brand"}
                                    {step === 3 && "Pick a Time"}
                                    {step === 4 && "Your Details"}
                                </>
                            )}
                        </DialogTitle>
                    </div>
                    <span className="text-xs font-mono bg-slate-800 px-2 py-1 rounded">Step {step}/4</span>
                </div>

                <div className="p-6">
                    {/* Step 1 Logic */}
                    {step === 1 && (
                        preselectedBrand ? (
                            <div className="space-y-4">
                                <Label>Laptop Model / Service Tag</Label>
                                <Input
                                    value={formData.model}
                                    onChange={e => setFormData({ ...formData, model: e.target.value })}
                                    placeholder="e.g. Dell Inspiron 15 3000"
                                    autoFocus
                                />
                                <p className="text-xs text-slate-500">
                                    Tip: You can find this on the sticker at the bottom of your laptop.
                                </p>
                                <Button onClick={handleModelSubmit} className="w-full mt-4" disabled={!formData.model}>
                                    Next <ArrowRight className="ml-2 w-4 h-4" />
                                </Button>
                            </div>
                        ) : (
                            <div className="grid grid-cols-2 gap-3">
                                {services.map((s) => (
                                    <button
                                        key={s.id}
                                        onClick={() => handleServiceSelect(s.id)}
                                        className="flex flex-col items-center justify-center p-4 border rounded-xl hover:border-amber-500 hover:bg-amber-50 transition-all text-center gap-2"
                                    >
                                        <div className="bg-slate-100 p-3 rounded-full">
                                            <s.icon className="w-6 h-6 text-slate-700" />
                                        </div>
                                        <span className="font-medium text-sm text-slate-900">{s.name}</span>
                                        <span className="text-xs text-slate-500 font-bold">{s.price}</span>
                                    </button>
                                ))}
                            </div>
                        )
                    )}

                    {/* Step 2 Logic */}
                    {step === 2 && (
                        preselectedBrand ? (
                            /* Brand Page: Step 2 is Service Selection */
                            <div className="grid grid-cols-2 gap-3">
                                {services.map((s) => (
                                    <button
                                        key={s.id}
                                        onClick={() => handleServiceSelect(s.id)}
                                        className="flex flex-col items-center justify-center p-4 border rounded-xl hover:border-amber-500 hover:bg-amber-50 transition-all text-center gap-2"
                                    >
                                        <div className="bg-slate-100 p-3 rounded-full">
                                            <s.icon className="w-6 h-6 text-slate-700" />
                                        </div>
                                        <span className="font-medium text-sm text-slate-900">{s.name}</span>
                                        <span className="text-xs text-slate-500 font-bold">{s.price}</span>
                                    </button>
                                ))}
                            </div>
                        ) : (
                            /* Generic Page: Step 2 is Brand Selection */
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                {brands.map((brand) => (
                                    <button
                                        key={brand}
                                        onClick={() => handleBrandSelect(brand)}
                                        className="p-4 border rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-all font-medium text-slate-700"
                                    >
                                        {brand}
                                    </button>
                                ))}
                            </div>
                        )
                    )}

                    {step === 3 && (
                        <div className="space-y-4">
                            <div className="flex items-center gap-2 text-slate-600 mb-2">
                                <Calendar className="w-5 h-5" />
                                <span className="font-medium">Available Slots (Today/Tomorrow)</span>
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                {timeSlots.map((time) => (
                                    <button
                                        key={time}
                                        onClick={() => handleSlotSelect(time)}
                                        className="p-3 border rounded-lg hover:border-green-500 hover:bg-green-50 transition-all text-sm font-medium"
                                    >
                                        {time}
                                    </button>
                                ))}
                            </div>
                            <p className="text-xs text-center text-slate-400 mt-4">
                                Technician usually arrives within 60 mins of slot time.
                            </p>
                        </div>
                    )}

                    {step === 4 && (
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <Label>Your Name</Label>
                                <Input
                                    value={formData.name}
                                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                                    placeholder="John Doe"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>Phone Number</Label>
                                <Input
                                    value={formData.phone}
                                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                                    placeholder="9876543210"
                                    type="tel"
                                />
                            </div>
                            <div className="space-y-2">
                                <div className="flex justify-between items-center">
                                    <Label>Address / Landmark</Label>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={handleDetectLocation}
                                        disabled={isLocating}
                                        className="h-8 gap-2 text-xs"
                                    >
                                        <MapPin className="w-3 h-3 text-blue-500" />
                                        {isLocating ? "Locating..." : "Use Current Location"}
                                    </Button>
                                </div>
                                <Textarea
                                    value={formData.address}
                                    onChange={e => setFormData({ ...formData, address: e.target.value })}
                                    placeholder="Flat No, Building, Street, Landmark (Near...)"
                                />
                            </div>

                            <Button
                                onClick={handleSubmit}
                                className="w-full bg-green-600 hover:bg-green-700 py-6 text-lg mt-2"
                                disabled={!formData.name || !formData.phone || !formData.address}
                            >
                                Confirm Booking on WhatsApp <CheckCircle className="ml-2 w-5 h-5" />
                            </Button>
                        </div>
                    )}
                </div>
            </DialogContent>
        </Dialog>
    );
}
