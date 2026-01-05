import { NavLink } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
    LayoutDashboard,
    KanbanSquare,
    ListTodo,
    Users,
    Settings,
    Tags,
    LogOut,
    Wallet,
    Contact2,
    PackageSearch,
    Shield,
    Megaphone,
    Inbox
} from "lucide-react";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/context/AuthContext";
import Logo from "@/components/Logo";


interface AdminSidebarProps {
    className?: string;
    onClose?: () => void;
}

const MENU_ITEMS = [
    { id: 'overview', label: 'Dashboard', icon: LayoutDashboard, path: '/admin/dashboard', roles: ['admin', 'receptionist', 'inventory_manager'] },
    { id: 'kanban', label: 'Work Board', icon: KanbanSquare, path: '/admin/kanban', roles: ['admin', 'receptionist', 'technician_manager'] },
    { id: 'new-bookings', label: 'New Bookings', icon: Inbox, path: '/admin/new-bookings', roles: ['admin', 'receptionist'] },
    { id: 'bookings', label: 'All Bookings', icon: ListTodo, path: '/admin/bookings', roles: ['admin', 'receptionist'] },
    { id: 'finance', label: 'Finance Hub', icon: Wallet, path: '/admin/finance', roles: ['admin'] },
    { id: 'customers', label: 'Customer CRM', icon: Contact2, path: '/admin/customers', roles: ['admin', 'receptionist'] },
    { id: 'inventory', label: 'Inventory', icon: PackageSearch, path: '/admin/inventory', roles: ['admin', 'inventory_manager'] },
    { id: 'marketing', label: 'Marketing', icon: Megaphone, path: '/admin/marketing', roles: ['admin', 'receptionist'] },
    { id: 'technicians', label: 'Technicians', icon: Users, path: '/admin/technicians', roles: ['admin', 'technician_manager', 'receptionist'] }, // Receptionist needs to assign
    { id: 'staff', label: 'Staff Access', icon: Shield, path: '/admin/staff', roles: ['admin'] }, // NEW
    { id: 'rates', label: 'Rate Cards', icon: Tags, path: '/admin/rates', roles: ['admin'] },
];

export default function AdminSidebar({ className, onClose }: AdminSidebarProps) {
    const { signOut } = useAuth();
    const [userRole, setUserRole] = useState<string>('admin');

    useEffect(() => {
        // Fetch role safely
        supabase.auth.getUser().then(async ({ data }) => {
            if (data.user) {
                const { data: roleData } = await supabase.from('user_roles').select('role').eq('user_id', data.user.id).single();
                if (roleData) setUserRole(roleData.role);
            }
        });
    }, []);

    // Filter items based on role
    const visibleItems = MENU_ITEMS.filter(item => item.roles.includes(userRole));

    return (
        <div className={`w-64 bg-slate-900 h-screen flex flex-col flex-shrink-0 text-slate-300 ${className || ''}`}>
            {/* Logo Area */}
            <div className="p-6 border-b border-slate-800">
                <div className="flex items-center gap-3">
                    <Logo variant="white" className="scale-90 origin-left" disableLink />
                </div>
                <div className="mt-4 px-2 py-1 bg-slate-800 rounded text-[10px] uppercase font-bold text-slate-400 text-center tracking-widest">
                    {userRole === 'inventory_manager' ? 'Inventory' : userRole} Portal
                </div>
            </div>

            {/* Navigation */}
            <div className="flex-1 py-6 px-3 space-y-1 overflow-y-auto">
                <p className="px-3 text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Main Menu</p>
                {visibleItems.map((item) => (
                    <NavLink
                        key={item.id}
                        to={item.path}
                        onClick={onClose}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-3 h-11 rounded-md transition-all font-medium ${isActive
                                ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20'
                                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                            }`
                        }
                    >
                        <item.icon className="w-4 h-4" />
                        {item.label}
                    </NavLink>
                ))}

                {userRole === 'admin' && (
                    <>
                        <p className="px-3 text-xs font-bold text-slate-500 uppercase tracking-widest mt-8 mb-2">System</p>
                        <NavLink
                            to="/admin/settings"
                            onClick={onClose}
                            className={({ isActive }) =>
                                `flex items-center gap-3 px-3 h-11 rounded-md transition-all font-medium ${isActive
                                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20'
                                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                                }`
                            }
                        >
                            <Settings className="w-4 h-4" /> Settings
                        </NavLink>
                    </>
                )}
            </div>

            {/* Footer / Logout */}
            <div className="p-4 border-t border-slate-800">
                <Button
                    variant="ghost"
                    className="w-full justify-start gap-3 text-rose-400 hover:text-rose-300 hover:bg-rose-950/30"
                    onClick={() => signOut()}
                >
                    <LogOut className="w-4 h-4" /> Sign Out
                </Button>
            </div>
        </div>
    );
}
