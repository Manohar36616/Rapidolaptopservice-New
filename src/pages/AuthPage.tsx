import { useState } from 'react';
import { useNavigate, useLocation, Navigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

import SEO from '@/components/SEO';
import { HybridAuthForm } from '@/components/HybridAuthForm';

const AuthPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();
  const { user, hasRole, loading: authLoading } = useAuth();

  // Redirect to Home by default, or to the referrer
  const from = (location.state as any)?.from?.pathname || '/';

  // Redirect if already logged in
  if (!authLoading && user) {
    if (hasRole('admin')) return <Navigate to="/admin" replace />;
    if (hasRole('technician')) return <Navigate to="/partner" replace />;
    return <Navigate to="/" replace />;
  }
  const handleAuthSuccess = () => {
    navigate(from, { replace: true });
  };

  return (
    <div className="min-h-screen pt-24 pb-12 bg-muted/30">
      <SEO
        title="Sign In - Laptop Repair Services"
        description="Sign in to manage your bookings"
        keywords="sign in, login, account"
      />

      <div className="container mx-auto px-4 max-w-md">
        <Card>
          <CardHeader>
            <CardTitle>Welcome to LaptopCare</CardTitle>
            <CardDescription>
              Sign in or create an account to manage your bookings
            </CardDescription>
          </CardHeader>
          <CardContent>
            <HybridAuthForm onSuccess={handleAuthSuccess} />
          </CardContent>
        </Card>

        <div className="mt-6 text-center space-y-2">
          <p className="text-sm text-gray-500">
            Are you a service professional?{' '}
            <Button variant="link" className="p-0 h-auto" onClick={() => toast({ title: "Coming Soon", description: "Professional registration will be available shortly." })}>
              Join as a Partner
            </Button>
          </p>
        </div>
      </div>
    </div >
  );
};

export default AuthPage;
