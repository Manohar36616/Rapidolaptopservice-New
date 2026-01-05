import { ReactNode } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { Loader2 } from 'lucide-react';
import { Button } from "@/components/ui/button";

interface ProtectedRouteProps {
  children: ReactNode;
  requireRole?: 'customer' | 'technician' | 'admin';
  redirectPath?: string;
}

export function ProtectedRoute({ children, requireRole, redirectPath }: ProtectedRouteProps) {
  const { user, loading, hasRole } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (!user) {
    const loginUrl = redirectPath || "/login";
    return <Navigate to={loginUrl} state={{ from: location }} replace />;
  }

  if (requireRole && !hasRole(requireRole)) {
    return (
      <div className="min-h-screen pt-24 pb-12 flex flex-col items-center justify-center">
        <div className="container mx-auto px-4 max-w-2xl text-center space-y-6">
          <h1 className="text-3xl font-bold">Access Denied</h1>
          <p className="text-muted-foreground">
            You don't have permission to access this page. Required role: {requireRole}
          </p>
          <Link to="/">
            <Button variant="default">
              Go Home
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
