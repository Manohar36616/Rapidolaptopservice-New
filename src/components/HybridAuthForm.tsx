import { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Loader2, ArrowRight, ShieldCheck, Mail, Smartphone } from 'lucide-react';

interface HybridAuthFormProps {
    onSuccess: (data: any) => void;
    brandingColor?: string;
    buttonTextColor?: string;
}

export const HybridAuthForm = ({ onSuccess, brandingColor = "bg-amber-500", buttonTextColor = "text-amber-950" }: HybridAuthFormProps) => {
    const [loading, setLoading] = useState(false);
    const [identifier, setIdentifier] = useState('');
    const [otp, setOtp] = useState('');
    const [sentCode, setSentCode] = useState(false);
    const [authType, setAuthType] = useState<'email' | 'phone' | null>(null);
    const { toast } = useToast();

    const detectAuthType = (val: string) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phoneRegex = /^\+?[\d\s-]{10,}$/;

        if (emailRegex.test(val)) return 'email';
        if (phoneRegex.test(val)) return 'phone';
        return null;
    };

    const handleSendOtp = async (e: React.FormEvent) => {
        e.preventDefault();
        const type = detectAuthType(identifier);

        if (!type) {
            toast({
                title: "Invalid Input",
                description: "Please enter a valid email address or phone number (with country code).",
                variant: "destructive"
            });
            return;
        }

        setLoading(true);
        setAuthType(type);

        try {
            let error;
            if (type === 'email') {
                const result = await supabase.auth.signInWithOtp({
                    email: identifier,
                    options: { shouldCreateUser: true }
                });
                error = result.error;
            } else {
                const result = await supabase.auth.signInWithOtp({
                    phone: identifier,
                    options: { shouldCreateUser: true }
                });
                error = result.error;
            }

            if (error) throw error;

            setSentCode(true);
            toast({
                title: 'Security code sent!',
                description: `Check your ${type} for the 6-digit verification code.`,
            });
        } catch (error: any) {
            toast({
                title: 'Verification Error',
                description: error.message || 'Failed to send OTP. Please try again.',
                variant: 'destructive',
            });
        } finally {
            setLoading(false);
        }
    };

    const handleVerifyOtp = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            let result;
            if (authType === 'email') {
                result = await supabase.auth.verifyOtp({
                    email: identifier,
                    token: otp,
                    type: 'email',
                });
            } else {
                result = await supabase.auth.verifyOtp({
                    phone: identifier,
                    token: otp,
                    type: 'sms',
                });
            }

            if (result.error) throw result.error;

            if (result.data.session) {
                toast({ title: 'Success', description: 'Identity verified successfully.' });
                onSuccess(result.data);
            }
        } catch (error: any) {
            toast({
                title: 'Invalid Code',
                description: 'The code provided is incorrect or has expired.',
                variant: 'destructive',
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full space-y-4">
            {!sentCode ? (
                <form onSubmit={handleSendOtp} className="space-y-5">
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-500">
                            {detectAuthType(identifier) === 'phone' ? <Smartphone className="w-4 h-4" /> : <Mail className="w-4 h-4" />}
                        </div>
                        <Input
                            type="text"
                            placeholder="Email or Phone (+91...)"
                            value={identifier}
                            onChange={(e) => setIdentifier(e.target.value)}
                            required
                            disabled={loading}
                            className="h-12 bg-slate-950 border-slate-800 text-white placeholder:text-slate-600 focus:ring-amber-500/20 focus:border-amber-500 rounded-xl pl-11 pr-4"
                        />
                    </div>
                    <Button
                        type="submit"
                        className={`w-full h-12 ${brandingColor} hover:opacity-90 ${buttonTextColor} font-black rounded-xl shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2`}
                        disabled={loading || !identifier}
                    >
                        {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <ArrowRight className="w-4 h-4" />}
                        Get Security Code
                    </Button>
                </form>
            ) : (
                <form onSubmit={handleVerifyOtp} className="space-y-5">
                    <div className="space-y-2 text-center">
                        <p className="text-xs text-slate-400">Verifying {identifier}</p>
                        <Input
                            type="text"
                            placeholder="000000"
                            value={otp}
                            onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                            required
                            disabled={loading}
                            className="h-14 bg-slate-950 border-slate-800 text-white text-center tracking-[0.5em] text-2xl font-mono focus:ring-amber-500/20 focus:border-amber-500 rounded-xl"
                            maxLength={6}
                        />
                    </div>
                    <Button
                        type="submit"
                        className={`w-full h-12 ${brandingColor} hover:opacity-90 ${buttonTextColor} font-black rounded-xl shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2`}
                        disabled={loading || otp.length !== 6}
                    >
                        {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <ShieldCheck className="w-4 h-4" />}
                        Verify & Login
                    </Button>
                    <button
                        type="button"
                        className="w-full text-slate-500 text-xs hover:text-slate-300 transition-colors py-2"
                        onClick={() => setSentCode(false)}
                        disabled={loading}
                    >
                        Entered wrong details? Back to login
                    </button>
                </form>
            )}
        </div>
    );
};
