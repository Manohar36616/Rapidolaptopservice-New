import { useNavigate, Navigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ShieldAlert, Lock } from 'lucide-react';
import Logo from '@/components/Logo';
import { HybridAuthForm } from '@/components/HybridAuthForm';

const AdminLoginPage = () => {
    const navigate = useNavigate();
    const { toast } = useToast();
    const { user, hasRole, loading: authLoading, refreshRoles } = useAuth();

    // Redirect if already logged in as admin
    if (!authLoading && user) {
        if (hasRole('admin')) return <Navigate to="/admin" replace />;
        // If logged in but not admin, maybe they shouldn't be here, but for now we let it be
    }

    const handleAuthSuccess = async (data: any) => {
        if (data.user) {
            // Check if this user has admin role
            const { data: roleData } = await supabase
                .from('user_roles')
                .select('role')
                .eq('user_id', data.user.id)
                .eq('role', 'admin')
                .single();

            if (roleData) {
                await refreshRoles();
                toast({ title: 'Welcome, Administrator', description: 'System access granted.' });
                navigate('/admin', { replace: true });
            } else {
                toast({
                    title: 'Access Denied',
                    description: 'Your account does not have administrative privileges.',
                    variant: 'destructive'
                });
                // Optional: sign out if they aren't authorized? 
                // For now just stay on login or redirect to home
                navigate('/', { replace: true });
            }
        }
    };

    return (
        <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4 relative overflow-hidden">
            {/* Background Decorative Elements - Professional Blue/Indigo for Admin */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
                <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />
                <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl" />
            </div>

            <div className="w-full max-w-md z-10 space-y-8">
                <div className="text-center space-y-2">
                    <div className="flex justify-center mb-6">
                        <Logo variant="white" className="scale-125" disableLink />
                    </div>
                </div>

                <Card className="bg-slate-900 border-slate-800 shadow-2xl rounded-2xl overflow-hidden">
                    <div className="h-2 bg-gradient-to-r from-blue-600 via-indigo-600 to-slate-900" />
                    <CardHeader className="space-y-1 pb-8 text-center">
                        <div className="flex justify-center mb-4">
                            <div className="p-3 bg-blue-500/10 rounded-2xl">
                                <ShieldAlert className="w-10 h-10 text-blue-500" />
                            </div>
                        </div>
                        <CardTitle className="text-2xl text-white font-black uppercase tracking-tight">Admin Console</CardTitle>
                        <CardDescription className="text-slate-400">
                            Enterprise Access Control System
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <HybridAuthForm
                            onSuccess={handleAuthSuccess}
                            brandingColor="bg-blue-600"
                            buttonTextColor="text-white"
                        />
                    </CardContent>
                </Card>

                <div className="text-center space-y-4 pt-4">
                    <div className="flex items-center justify-center gap-2 text-slate-500 text-xs uppercase tracking-widest font-bold">
                        <Lock className="w-3 h-3" /> Secure Gateway
                    </div>
                    <p className="text-slate-600 text-[10px] max-w-xs mx-auto">
                        This system is restricted to authorized LaptopCare administrators.
                        Unauthorized access attempts are logged and may be subject to legal action.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default AdminLoginPage;
