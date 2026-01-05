import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Laptop, Battery, Wrench, Keyboard, Monitor, ArrowRight, ArrowLeft, Calendar, MapPin, CheckCircle, LogIn, Phone } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/context/AuthContext";
import SoftLoginModal from "./SoftLoginModal";
import { useNavigate } from "react-router-dom";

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
    const { user } = useAuth();
    const navigate = useNavigate();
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
    const [isSoftLoginOpen, setIsSoftLoginOpen] = useState(false);

    // Auto-fill logic for logged-in users
    useEffect(() => {
        if (user && isOpen) {
            const fetchLastBooking = async () => {
                const { data, error } = await supabase
                    .from('bookings')
                    .select('customer_name, customer_phone, customer_address')
                    .eq('user_id', user.id)
                    .order('created_at', { ascending: false })
                    .limit(1)
                    .single();

                if (data && !error) {
                    setFormData(prev => ({
                        ...prev,
                        name: data.customer_name || prev.name,
                        phone: data.customer_phone || prev.phone,
                        address: data.customer_address || prev.address
                    }));
                } else if (user.user_metadata?.full_name || user.email) {
                    // Fallback to user metadata
                    setFormData(prev => ({
                        ...prev,
                        name: prev.name || user.user_metadata?.full_name || "",
                        phone: prev.phone || user.user_metadata?.phone || ""
                    }));
                }
            };
            fetchLastBooking();
        }
    }, [user, isOpen]);

    const nextStep = () => setStep(prev => prev + 1);
    const prevStep = () => setStep(prev => prev - 1);

    const handleServiceSelect = (id: string) => {
        setFormData(prev => ({ ...prev, service: id }));
    };

    const handleBrandSelect = (brand: string) => {
        setFormData(prev => ({ ...prev, brand }));
    };

    const handleSlotSelect = (time: string) => {
        setFormData(prev => ({ ...prev, time, date: "Today/Tomorrow" }));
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
        const jobId = Math.floor(100000 + Math.random() * 900000).toString();
        const jobStartCode = Math.floor(100000 + Math.random() * 900000).toString();

        const serviceObj = services.find(s => s.id === formData.service);
        const serviceName = serviceObj?.name || formData.service;
        const estimatedPrice = parseInt(serviceObj?.price.replace(/[^0-9]/g, '')) || 0;

        try {
            // 1. Insert the booking
            const { error: bookingError } = await supabase.from('bookings').insert({
                job_id: jobId,
                job_code: jobId, // keeping for legacy compatibility if needed
                customer_id: user?.id || null,
                user_id: user?.id || null,
                customer_name: formData.name,
                customer_phone: formData.phone,
                customer_address: formData.address,
                issue: serviceName,
                brand: formData.brand,
                slot_date: new Date().toISOString().split('T')[0], // placeholder or real date if step 3 had one
                slot_time: formData.time,
                address: formData.address,
                estimated_price: estimatedPrice,
                status: 'BOOKED',
                job_start_code: jobStartCode,
                service_items: [{
                    id: formData.service,
                    name: serviceName,
                    price: estimatedPrice,
                    brand: formData.brand,
                    model: formData.model
                }],
                payment_method: 'cash_on_delivery',
                subtotal: estimatedPrice,
                service_fee: 49,
                gst_amount: 0,
                total_amount: estimatedPrice,
                booking_date: new Date().toISOString(),
                time_slot: formData.time,
            });

            if (bookingError) {
                console.error("Supabase Booking save error:", bookingError);
                toast({
                    title: "Database Error",
                    description: "Lead captured for WhatsApp, but failed to save in dashboard. Please report this.",
                    variant: "destructive",
                });
            } else {
                console.log("Booking successfully saved to Supabase.");

                // 2. Sync phone/name back to users table if logged in
                if (user) {
                    await supabase.from('users').upsert({
                        id: user.id,
                        name: formData.name,
                        phone: formData.phone,
                    }, { onConflict: 'id' });
                }
            }
        } catch (err) {
            console.error("Booking save exception:", err);
        }

        let msgText = `*New Booking Request*\n\n` +
            `🆔 Job ID: ${jobId}\n` +
            `🔐 Start Code: ${jobStartCode}\n` +
            `🛠 Issue: ${serviceName}\n` +
            `💻 Brand: ${formData.brand}\n` +
            (formData.model ? `🔢 Model: ${formData.model}\n` : "") +
            `📅 Slot: Today @ ${formData.time}\n` +
            `📍 Address: ${formData.address}\n` +
            `👤 Name: ${formData.name}\n` +
            `💰 Est. Price: ₹${estimatedPrice}\n`;

        if (formData.lat && formData.lng) {
            msgText += `\n🗺 Google Maps: https://www.google.com/maps?q=${formData.lat},${formData.lng}\n`;
        }

        msgText += `\nPlease confirm my booking status as BOOKED.`;

        const message = encodeURIComponent(msgText);
        window.open(`https://wa.me/919346583393?text=${message}`, "_blank");
        onClose();

        toast({
            title: "Request Received!",
            description: "Opening WhatsApp to finalize details...",
            duration: 3000,
        });

        // Redirect to My Bookings if logged in
        if (user) {
            navigate("/customer");
        }
    };

    return (
        <>
            <Dialog open={isOpen} onOpenChange={onClose}>
                <DialogContent className="sm:max-w-md p-0 overflow-hidden bg-white max-h-[90vh] overflow-y-auto">
                    <div className="bg-slate-900 p-4 text-white">
                        <div className="flex justify-between items-center mb-4">
                            <div className="flex items-center gap-2">
                                {step > 1 && (
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        onClick={prevStep}
                                        className="h-8 w-8 text-white hover:bg-slate-800"
                                    >
                                        <ArrowLeft className="h-4 w-4" />
                                    </Button>
                                )}
                                <DialogTitle className="text-lg font-semibold">
                                    {step === 1 && "Select Issue"}
                                    {step === 2 && "Select Brand"}
                                    {step === 3 && "Pick a Time"}
                                    {step === 4 && "Confirm Booking"}
                                </DialogTitle>
                            </div>
                            <span className="text-xs font-mono bg-slate-800 px-2 py-1 rounded">Step {step}/4</span>
                        </div>
                        {/* Stepper UI */}
                        <div className="flex gap-1 h-1">
                            {[1, 2, 3, 4].map((i) => (
                                <div
                                    key={i}
                                    className={`flex-1 rounded-full ${i <= step ? "bg-amber-500" : "bg-slate-700"}`}
                                />
                            ))}
                        </div>
                    </div>

                    <div className="p-6">
                        {step === 1 && (
                            <div className="space-y-6">
                                <div className="grid grid-cols-2 gap-3">
                                    {services.map((s) => (
                                        <button
                                            key={s.id}
                                            onClick={() => handleServiceSelect(s.id)}
                                            className={`flex flex-col items-center justify-center p-4 border rounded-xl transition-all text-center gap-2 ${formData.service === s.id
                                                ? "border-amber-500 bg-amber-50 ring-2 ring-amber-500 ring-opacity-50"
                                                : "border-slate-200 hover:border-amber-500 hover:bg-amber-50"
                                                }`}
                                        >
                                            <div className={`p-3 rounded-full ${formData.service === s.id ? "bg-amber-100" : "bg-slate-100"}`}>
                                                <s.icon className={`w-6 h-6 ${formData.service === s.id ? "text-amber-600" : "text-slate-700"}`} />
                                            </div>
                                            <span className={`font-medium text-sm ${formData.service === s.id ? "text-amber-900" : "text-slate-900"}`}>{s.name}</span>
                                            <span className={`text-xs font-bold ${formData.service === s.id ? "text-amber-600" : "text-slate-500"}`}>{s.price}</span>
                                        </button>
                                    ))}
                                </div>
                                <Button
                                    onClick={nextStep}
                                    className="w-full bg-slate-900 hover:bg-slate-800 py-6"
                                    disabled={!formData.service}
                                >
                                    Continue to Brand <ArrowRight className="ml-2 w-4 h-4" />
                                </Button>
                            </div>
                        )}

                        {step === 2 && (
                            <div className="space-y-6">
                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                    {brands.map((brand) => (
                                        <button
                                            key={brand}
                                            onClick={() => handleBrandSelect(brand)}
                                            className={`p-4 border rounded-xl transition-all font-medium ${formData.brand === brand
                                                ? "border-blue-500 bg-blue-50 text-blue-700 ring-2 ring-blue-500 ring-opacity-50"
                                                : "border-slate-200 hover:border-blue-500 hover:bg-blue-50 text-slate-700"
                                                }`}
                                        >
                                            {brand}
                                        </button>
                                    ))}
                                </div>
                                <div className="space-y-2">
                                    <Label className="text-slate-600">Model Name (Optional)</Label>
                                    <Input
                                        value={formData.model}
                                        onChange={e => setFormData({ ...formData, model: e.target.value })}
                                        placeholder="e.g. Dell Inspiron 15"
                                        className="border-slate-200"
                                    />
                                </div>
                                <Button
                                    onClick={nextStep}
                                    className="w-full bg-slate-900 hover:bg-slate-800 py-6"
                                    disabled={!formData.brand}
                                >
                                    Continue to Slots <ArrowRight className="ml-2 w-4 h-4" />
                                </Button>
                            </div>
                        )}

                        {step === 3 && (
                            <div className="space-y-6">
                                <div className="flex items-center gap-2 text-slate-600">
                                    <Calendar className="w-5 h-5 text-blue-500" />
                                    <span className="font-medium">Available for Today & Tomorrow</span>
                                </div>
                                <div className="grid grid-cols-2 gap-3">
                                    {timeSlots.map((time) => (
                                        <button
                                            key={time}
                                            onClick={() => handleSlotSelect(time)}
                                            className={`p-3 border rounded-lg transition-all text-sm font-medium ${formData.time === time
                                                ? "border-green-500 bg-green-50 text-green-700 ring-2 ring-green-500 ring-opacity-50"
                                                : "border-slate-200 hover:border-green-500 hover:bg-green-50 text-slate-700"
                                                }`}
                                        >
                                            {time}
                                        </button>
                                    ))}
                                </div>
                                <p className="text-xs text-center text-slate-400">
                                    Technician usually arrives within 60 mins of slot time.
                                </p>
                                <Button
                                    onClick={nextStep}
                                    className="w-full bg-slate-900 hover:bg-slate-800 py-6"
                                    disabled={!formData.time}
                                >
                                    Continue to Details <ArrowRight className="ml-2 w-4 h-4" />
                                </Button>
                            </div>
                        )}

                        {step === 4 && (
                            <div className="space-y-6">
                                {/* Summary Preview */}
                                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-3">
                                    <div className="flex justify-between items-center">
                                        <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">Booking Summary</h4>
                                        {user && (
                                            <div className="flex items-center gap-1.5 px-2 py-1 bg-emerald-50 rounded-full border border-emerald-100">
                                                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                                <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-tight">Verified User</span>
                                            </div>
                                        )}
                                    </div>
                                    <div className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
                                        <div className="flex flex-col">
                                            <span className="text-slate-400 text-[10px] font-bold uppercase tracking-tight mb-0.5">Service</span>
                                            <span className="font-bold text-slate-900 truncate">
                                                {services.find(s => s.id === formData.service)?.name || "Not Selected"}
                                            </span>
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="text-slate-400 text-[10px] font-bold uppercase tracking-tight mb-0.5">Brand</span>
                                            <span className="font-bold text-slate-900 truncate">{formData.brand} {formData.model && `(${formData.model})`}</span>
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="text-slate-400 text-[10px] font-bold uppercase tracking-tight mb-0.5">Time Slot</span>
                                            <span className="font-bold text-slate-900">{formData.time || "Not Selected"}</span>
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="text-slate-400 text-[10px] font-bold uppercase tracking-tight mb-0.5">Price (Est.)</span>
                                            <span className="font-bold text-emerald-600">
                                                {services.find(s => s.id === formData.service)?.price || "—"}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {!user ? (
                                    <div className="py-2 space-y-6">
                                        <div className="bg-blue-50/50 p-6 rounded-3xl border border-blue-100 text-center space-y-4">
                                            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto shadow-sm">
                                                <Phone className="h-8 w-8 text-blue-600" />
                                            </div>
                                            <div className="space-y-1">
                                                <h3 className="font-bold text-lg text-slate-900 leading-tight">Verification Required</h3>
                                                <p className="text-sm text-slate-500 px-4">
                                                    To complete your booking and track your repair, please verify your mobile number.
                                                </p>
                                            </div>
                                            <Button
                                                onClick={() => setIsSoftLoginOpen(true)}
                                                className="w-full bg-blue-600 hover:bg-blue-700 h-14 rounded-2xl font-bold text-lg shadow-lg shadow-blue-200 transition-all active:scale-95"
                                            >
                                                Verify Phone / Login
                                            </Button>
                                        </div>
                                        <p className="text-[10px] text-center text-slate-400 font-medium px-8">
                                            By continuing, you agree to our Terms of Service and Privacy Policy.
                                        </p>
                                    </div>
                                ) : (
                                    <div className="space-y-5 animate-in fade-in slide-in-from-bottom-4 duration-500">
                                        <div className="space-y-2">
                                            <Label className="text-xs font-bold text-slate-500 uppercase tracking-tight ml-1">Your Name</Label>
                                            <Input
                                                value={formData.name}
                                                onChange={e => setFormData({ ...formData, name: e.target.value })}
                                                placeholder="John Doe"
                                                className="h-12 border-slate-200 rounded-xl font-medium focus:border-blue-500"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label className="text-xs font-bold text-slate-500 uppercase tracking-tight ml-1">Phone Number</Label>
                                            <Input
                                                value={formData.phone}
                                                onChange={e => setFormData({ ...formData, phone: e.target.value })}
                                                placeholder="9876543210"
                                                type="tel"
                                                className="h-12 border-slate-200 rounded-xl font-medium focus:border-blue-500"
                                                disabled={!!user?.phone} // Locked ONLY if they logged in via Phone auth
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <div className="flex justify-between items-center ml-1">
                                                <Label className="text-xs font-bold text-slate-500 uppercase tracking-tight">Address / Landmark</Label>
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    onClick={handleDetectLocation}
                                                    disabled={isLocating}
                                                    className="h-8 gap-2 text-[10px] font-bold text-blue-600 hover:bg-blue-50 rounded-lg p-0 pr-1 transition-all"
                                                >
                                                    <MapPin className="w-3.5 h-3.5" />
                                                    {isLocating ? "LOCATING..." : "USE CURRENT LOCATION"}
                                                </Button>
                                            </div>
                                            <Textarea
                                                value={formData.address}
                                                onChange={e => setFormData({ ...formData, address: e.target.value })}
                                                placeholder="Flat No, Building, Street, Landmark (Near...)"
                                                className="min-h-[100px] border-slate-200 rounded-xl font-medium focus:border-blue-500"
                                            />
                                        </div>

                                        <Button
                                            onClick={handleSubmit}
                                            className="w-full bg-emerald-600 hover:bg-emerald-700 py-8 text-xl font-bold rounded-2xl shadow-xl shadow-emerald-200 transition-all active:scale-95 group"
                                            disabled={!formData.name || !formData.address}
                                        >
                                            Confirm & Book via WhatsApp
                                            <CheckCircle className="ml-2 w-6 h-6 group-hover:scale-110 transition-transform" />
                                        </Button>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </DialogContent>
            </Dialog>

            <SoftLoginModal
                isOpen={isSoftLoginOpen}
                onClose={() => setIsSoftLoginOpen(false)}
                onSuccess={() => {
                    setIsSoftLoginOpen(false);
                }}
            />
        </>
    );
}
