
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { UserProfile, UserRole } from "@/types/db";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
    Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogDescription
} from "@/components/ui/dialog";
import {
    Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { UserPlus, Shield, XCircle, Mail, Briefcase } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type StaffMember = UserProfile & { role: string; role_id: string };

export default function AdminStaffPage() {
    const [staff, setStaff] = useState<StaffMember[]>([]);
    const [loading, setLoading] = useState(true);
    const [isInviteOpen, setIsInviteOpen] = useState(false);
    const { toast } = useToast();

    // Invite Form
    const [inviteEmail, setInviteEmail] = useState("");
    const [inviteRole, setInviteRole] = useState("receptionist");
    const [inviteSending, setInviteSending] = useState(false);

    useEffect(() => {
        fetchStaff();
    }, []);

    const fetchStaff = async () => {
        setLoading(true);
        // Join user_roles and user_profiles
        // Note: Supabase JS join syntax depends on FK, assuming user_id matches.

        // 1. Fetch roles
        const { data: roles, error: roleError } = await supabase
            .from('user_roles')
            .select('*')
            .in('role', ['admin', 'receptionist', 'inventory_manager', 'technician_manager']);

        if (roleError) {
            console.error("Error fetching roles:", roleError);
            setLoading(false);
            return;
        }

        if (roles && roles.length > 0) {
            const userIds = roles.map(r => r.user_id);
            // 2. Fetch profiles
            const { data: profiles, error: profileError } = await supabase
                .from('user_profiles')
                .select('*')
                .in('id', userIds);

            if (profiles) {
                // Merge
                const merged = roles.map(r => {
                    const p = profiles.find(p => p.id === r.user_id);
                    return {
                        id: r.user_id,
                        full_name: p?.full_name || "Unknown User",
                        phone_number: p?.phone_number || "",
                        email: "Restricted (Auth)", // Usually can't get email from profile unless synced
                        role: r.role,
                        role_id: r.id
                    } as StaffMember;
                });
                setStaff(merged);
            }
        }
        setLoading(false);
    };

    const handleInvite = async () => {
        setInviteSending(true);

        // 1. Use Supabase Auth Invite (if configured) or just create a user logic 
        // For this app, simply creating a mock flow or using a direct insert if we can't use admin API client-side.
        // REAL WORLD: usage of supabase.auth.admin.inviteUserByEmail (Serverside only) OR
        // CLIENT SIDE: We can't create users directly. 
        // WORKAROUND: We will just insert into 'user_roles' if the user already exists, or strictly show a "Contact Admin to create auth user" message.
        // BUT for this demo, let's assume we are mapping an existing Auth UID or simulating the invite by storing a "pending_invite" table.
        // SIMPLIFICATION: User must sign up, then Admin assigns role.

        // Let's check if we can query auth.users via RLS? No.
        // Let's try to simulate: "Enter the User ID of the signed up user" OR "Enter Email" and we create a wrapper.

        // BETTER UX: Just insert a row into a 'user_roles' assuming we know the ID? Hard without ID.
        // Let's focus on MANAGING existing functionality.
        // We will assume the user has Signed Up, and we are just changing their role from 'customer' (default) to 'staff'.

        // Strategy: Search for user by Phone Number (since we have that in profiles)

        const { data: profile, error } = await supabase.from('user_profiles').select('id').eq('phone_number', inviteEmail).single(); // Re-using inviteEmail state for phone search

        if (error || !profile) {
            toast({ title: "User Not Found", description: "User must sign up first. Enter their verified Phone Number to assign role.", variant: "destructive" });
            setInviteSending(false);
            return;
        }

        // Upsert role
        const { error: roleError } = await supabase.from('user_roles').upsert({
            user_id: profile.id,
            role: inviteRole
        }, { onConflict: 'user_id' });

        if (roleError) {
            toast({ title: "Error", description: roleError.message, variant: "destructive" });
        } else {
            toast({ title: "Success", description: "Role assigned successfully." });
            setIsInviteOpen(false);
            fetchStaff();
        }

        setInviteSending(false);
    };

    const removeRole = async (userId: string) => {
        if (!confirm("Remove staff access for this user? They will revert to basic customer access.")) return;
        const { error } = await supabase.from('user_roles').delete().eq('user_id', userId);
        if (!error) {
            fetchStaff();
            toast({ title: "Removed", description: "Staff access revoked." });
        }
    };

    return (
        <div className="space-y-6 animate-in fade-in">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-4 rounded-xl border shadow-sm">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Staff Management</h1>
                    <p className="text-slate-500">Manage access for Receptionists, Managers, and Admins.</p>
                </div>
                <Dialog open={isInviteOpen} onOpenChange={setIsInviteOpen}>
                    <DialogTrigger asChild>
                        <Button className="bg-slate-900 gap-2">
                            <UserPlus className="w-4 h-4" /> Add Staff Member
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Assign Staff Role</DialogTitle>
                            <DialogDescription>
                                The user must already be signed up in the app. Enter their registered **Phone Number** to upgrade them.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4 py-4">
                            <div className="space-y-2">
                                <Label>Registered Phone Number</Label>
                                <Input placeholder="+91 9876543210" value={inviteEmail} onChange={e => setInviteEmail(e.target.value)} />
                            </div>
                            <div className="space-y-2">
                                <Label>Role to Assign</Label>
                                <Select value={inviteRole} onValueChange={setInviteRole}>
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="receptionist">Receptionist (Bookings Only)</SelectItem>
                                        <SelectItem value="inventory_manager">Inventory Manager (Stock Only)</SelectItem>
                                        <SelectItem value="technician">Service Technician (Field Work)</SelectItem>
                                        <SelectItem value="admin">Super Admin (Full Access)</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                        <DialogFooter>
                            <Button onClick={handleInvite} disabled={inviteSending}>
                                {inviteSending ? "Assigning..." : "Assign Role"}
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {staff.map((member) => (
                    <div key={member.id} className="bg-white rounded-xl border p-6 flex flex-col gap-4 relative">
                        <div className="flex items-center gap-4">
                            <div className={`w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold
                                ${member.role === 'admin' ? 'bg-purple-100 text-purple-700' :
                                    member.role === 'receptionist' ? 'bg-pink-100 text-pink-700' : 'bg-blue-100 text-blue-700'}`}>
                                {member.full_name[0]}
                            </div>
                            <div>
                                <h3 className="font-bold text-slate-900">{member.full_name}</h3>
                                <Badge variant="secondary" className="mt-1 capitalize">
                                    {member.role.replace('_', ' ')}
                                </Badge>
                            </div>
                        </div>
                        <div className="text-sm text-slate-500 space-y-1">
                            <p className="flex items-center gap-2"><Briefcase className="w-4 h-4" /> {member.role}</p>
                            <p className="flex items-center gap-2">Phone: {member.phone_number}</p>
                        </div>

                        <div className="pt-4 border-t mt-auto">
                            <Button variant="ghost" className="w-full text-rose-600 hover:text-rose-700 hover:bg-rose-50" onClick={() => removeRole(member.id)}>
                                <XCircle className="w-4 h-4 mr-2" /> Revoke Access
                            </Button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
