import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { User, Session } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';

type AppRole = 'customer' | 'technician' | 'admin';

interface AuthContextType {
  user: User | null;
  session: Session | null;
  roles: AppRole[];
  loading: boolean;
  hasRole: (role: AppRole) => boolean;
  signOut: () => Promise<void>;
  refreshRoles: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Fetch user roles from the database
const fetchUserRoles = async (userId: string, email?: string): Promise<AppRole[]> => {
  try {
    const roles: AppRole[] = [];

    // 1. Check user_roles table
    const { data: rolesData, error: rolesError } = await supabase
      .from('user_roles')
      .select('role')
      .eq('user_id', userId);

    if (!rolesError && rolesData) {
      roles.push(...rolesData.map(r => r.role as AppRole));
    }

    // 2. Check technicians table as secondary source of truth (requested by user)
    if (email) {
      const { data: techData } = await (supabase as any)
        .from('technicians')
        .select('id, active, is_active')
        .eq('email', email)
        .limit(1);

      if (techData && techData.length > 0 && (techData[0].active || techData[0].is_active) && !roles.includes('technician')) {
        roles.push('technician');
      }
    }

    if (roles.length === 0) {
      return ['customer']; // Default to customer role if no roles assigned
    }

    return roles;
  } catch (error) {
    console.error('Error fetching user roles:', error);
    return ['customer'];
  }
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [roles, setRoles] = useState<AppRole[]>([]);
  const [loading, setLoading] = useState(true);

  const refreshRoles = async () => {
    if (user) {
      const userRoles = await fetchUserRoles(user.id, user.email);
      setRoles(userRoles);
    }
  };

  useEffect(() => {
    // Set up auth state listener FIRST
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setSession(session);
        setUser(session?.user ?? null);

        // Fetch roles from database after auth state change
        if (session?.user) {
          // Use setTimeout to avoid Supabase client deadlock
          setTimeout(async () => {
            const userRoles = await fetchUserRoles(session.user.id, session.user.email);
            setRoles(userRoles);
            setLoading(false);
          }, 0);
        } else {
          setRoles([]);
          setLoading(false);
        }
      }
    );

    // THEN check for existing session
    supabase.auth.getSession().then(async ({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);

      if (session?.user) {
        const userRoles = await fetchUserRoles(session.user.id, session.user.email);
        setRoles(userRoles);
      }
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const hasRole = (role: AppRole) => roles.includes(role);

  const signOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setSession(null);
    setRoles([]);
  };

  return (
    <AuthContext.Provider value={{ user, session, roles, loading, hasRole, signOut, refreshRoles }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
