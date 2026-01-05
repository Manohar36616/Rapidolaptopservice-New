
import { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, ShieldCheck, Briefcase, ArrowRight } from 'lucide-react';
import Logo from '@/components/Logo';
import { HybridAuthForm } from '@/components/HybridAuthForm';

const PartnerLoginPage = () => {
    const navigate = useNavigate();
    const { toast } = useToast();
    const { user, hasRole, loading: authLoading, refreshRoles } = useAuth();

    // Redirect if already logged in as technician
    if (!authLoading && user) {
        if (hasRole('technician')) return <Navigate to="/partner" replace />;
        if (hasRole('admin')) return <Navigate to="/admin" replace />;
        return <Navigate to="/" replace />;
    }
    const handleAuthSuccess = async (data: any) => {
        if (data.user) {
            const { data: tech } = await (supabase as any)
                .from('technicians')
                .select('id')
                .eq('email', data.user.email)
                .single();

            if (tech) {
                await supabase.from('user_roles').upsert({
                    user_id: data.user.id,
                    role: 'technician'
                }, { onConflict: 'user_id, role' });

                await refreshRoles();
                toast({ title: 'Success', description: 'Technician identity verified.' });
                navigate('/partner', { replace: true });
            } else {
                toast({
                    title: 'Role Restricted',
                    description: 'You are not registered as a technician.',
                    variant: 'destructive'
                });
                navigate('/', { replace: true });
            }
        }
    };

    return (
        <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4 relative overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
                <div className="absolute -top-24 -left-24 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl" />
                <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl" />
            </div>

            <div className="w-full max-w-md z-10 space-y-8">
                <div className="text-center space-y-2">
                    <div className="flex justify-center mb-6">
                        <Logo variant="white" className="scale-125" disableLink />
                    </div>
                    <h1 className="text-2xl font-black text-white tracking-tight uppercase">Partner Portal</h1>
                    <p className="text-slate-400 text-sm">Official Service Network Login</p>
                </div>

                <Card className="bg-slate-900 border-slate-800 shadow-2xl rounded-2xl overflow-hidden">
                    <div className="h-2 bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500" />
                    <CardHeader className="space-y-1 pb-8">
                        <CardTitle className="text-xl text-white flex items-center gap-2">
                            <Briefcase className="w-5 h-5 text-amber-500" />
                            Partner Sign In
                        </CardTitle>
                        <CardDescription className="text-slate-400">
                            Enter your registered partner email or mobile to access the dashboard
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <HybridAuthForm
                            onSuccess={handleAuthSuccess}
                            brandingColor="bg-amber-500"
                            buttonTextColor="text-amber-950"
                        />
                    </CardContent>
                </Card>

                <div className="text-center pt-8">
                    <p className="text-slate-500 text-xs">
                        Authorized Personnel Only. All activities are monitored. <br />
                        For support, contact System Administration.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default PartnerLoginPage;
