import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { Loader2, Mail, Key } from "lucide-react";

interface SoftLoginModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
}

export default function SoftLoginModal({ isOpen, onClose, onSuccess }: SoftLoginModalProps) {
    const [emailOrPhone, setEmailOrPhone] = useState("");
    const [otp, setOtp] = useState("");
    const [step, setStep] = useState(1); // 1: Input, 2: OTP
    const [method, setMethod] = useState<'email' | 'phone'>('phone');
    const [loading, setLoading] = useState(false);
    const { toast } = useToast();

    const handleSendOTP = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            const isPhone = /^\+?[\d\s-]{10,}$/.test(emailOrPhone);
            const loginMethod = isPhone ? 'phone' : 'email';
            setMethod(loginMethod);

            const { error } = await supabase.auth.signInWithOtp(
                isPhone
                    ? { phone: emailOrPhone }
                    : {
                        email: emailOrPhone,
                        options: { emailRedirectTo: window.location.origin }
                    }
            );

            if (error) throw error;

            toast({
                title: "OTP Sent",
                description: `Checks your ${loginMethod} for the login code.`,
            });
            setStep(2);
        } catch (error: any) {
            toast({
                title: "Login Failed",
                description: error.message || "Could not send OTP",
                variant: "destructive",
            });
        } finally {
            setLoading(false);
        }
    };

    const handleVerifyOTP = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            const { error } = await supabase.auth.verifyOtp(
                method === 'phone'
                    ? { phone: emailOrPhone, token: otp, type: 'sms' }
                    : { email: emailOrPhone, token: otp, type: 'email' }
            );

            if (error) throw error;

            toast({
                title: "Welcome Back!",
                description: "Signed in successfully.",
            });
            onSuccess();
            onClose();
        } catch (error: any) {
            toast({
                title: "Verification Failed",
                description: error.message || "Invalid OTP",
                variant: "destructive",
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[400px] rounded-3xl">
                <DialogHeader>
                    <div className="flex justify-center mb-2">
                        <div className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                            Customer Verification
                        </div>
                    </div>
                    <DialogTitle className="text-center text-xl font-bold">
                        {step === 1 ? "Welcome to LaptopCare" : "Verify OTP"}
                    </DialogTitle>
                    <DialogDescription className="text-center">
                        {step === 1
                            ? "Enter your mobile number to continue with your booking"
                            : `We've sent a 6-digit code to ${emailOrPhone}`}
                    </DialogDescription>
                </DialogHeader>

                <div className="py-4">
                    {step === 1 ? (
                        <form onSubmit={handleSendOTP} className="space-y-5">
                            <div className="space-y-2">
                                <Label htmlFor="login" className="text-slate-600 font-medium">Mobile Number / Email</Label>
                                <div className="relative">
                                    <div className="absolute left-3 top-3 flex items-center gap-2 border-r pr-2 border-slate-200">
                                        <span className="text-sm font-bold text-slate-400">IN</span>
                                    </div>
                                    <Input
                                        id="login"
                                        placeholder="+91 00000 00000"
                                        className="pl-14 h-12 rounded-xl border-slate-200 focus:border-blue-500 transition-all font-medium"
                                        value={emailOrPhone}
                                        onChange={(e) => setEmailOrPhone(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>
                            <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 h-12 rounded-xl font-bold shadow-lg shadow-blue-100 transition-all" disabled={loading}>
                                {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Verify & Continue"}
                            </Button>
                        </form>
                    ) : (
                        <form onSubmit={handleVerifyOTP} className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="otp">Verification Code</Label>
                                <div className="relative">
                                    <Key className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                                    <Input
                                        id="otp"
                                        type="text"
                                        placeholder="123456"
                                        className="pl-10 text-center tracking-widest font-bold text-lg"
                                        value={otp}
                                        onChange={(e) => setOtp(e.target.value)}
                                        maxLength={6}
                                        autoFocus
                                        required
                                    />
                                </div>
                            </div>
                            <Button type="submit" className="w-full bg-slate-900" disabled={loading}>
                                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                Verify & Continue
                            </Button>
                            <Button
                                type="button"
                                variant="ghost"
                                className="w-full text-xs text-slate-500"
                                onClick={() => setStep(1)}
                            >
                                Use a different ID
                            </Button>
                        </form>
                    )}
                </div>
            </DialogContent>
        </Dialog>
    );
}
