import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Loader2, MapPin, Phone, Clock, DollarSign, Calendar, Navigation, CheckCircle } from "lucide-react";
import { format } from "date-fns";
import { Booking } from "@/types/db";
import { Skeleton } from "@/components/ui/skeleton";

const TechnicianPortal = () => {
  const { user, hasRole, loading: authLoading } = useAuth();
  const [assignedJobs, setAssignedJobs] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [todayEarnings, setTodayEarnings] = useState(0);
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    if (!authLoading && user) {
      if (!hasRole('technician') && !hasRole('admin')) {
        navigate('/');
        return;
      }
      fetchDashboardData();
    }
  }, [user, authLoading, hasRole, navigate]);

  const fetchDashboardData = async () => {
    try {
      if (!user) return;

      // Fetch jobs assigned to this technician (or all for admin test)
      // In a real scenario, you'd filter by professional_id linked to user.id
      // For this demo, we'll fetch all 'pending' or 'in-progress' jobs if admin, 
      // or filter if we had a professional table link. 
      // Assuming user.id is the professional_id for simplicity or we fetch all.

      const { data: jobs, error } = await supabase
        .from('bookings')
        .select('*')
        .or('status.eq.pending,status.eq.in-progress,status.eq.confirmed')
        .order('booking_date', { ascending: true });

      if (error) throw error;

      setAssignedJobs(jobs as Booking[]);

      // Calculate "earnings" (mock calculation for demo)
      const earnings = jobs?.reduce((acc, job) => {
        return job.status === 'completed' ? acc + Number(job.total_amount) : acc;
      }, 0) || 0;
      setTodayEarnings(earnings);

    } catch (error) {
      console.error("Error fetching dashboard:", error);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (jobId: string, newStatus: string) => {
    try {
      const { error } = await supabase
        .from('bookings')
        .update({ status: newStatus })
        .eq('id', jobId);

      if (error) throw error;

      toast({ title: "Status Updated", description: `Job marked as ${newStatus}` });
      fetchDashboardData(); // Refresh list
    } catch (e) {
      toast({ title: "Update Failed", variant: "destructive" });
    }
  };

  if (authLoading || loading) {
    return <div className="min-h-screen pt-24 px-4"><Skeleton className="h-40 w-full mb-4" /><Skeleton className="h-60 w-full" /></div>;
  }

  return (
    <div className="min-h-screen pt-20 pb-20 bg-gray-50">
      {/* Header Stats */}
      <div className="bg-white p-4 shadow-sm sticky top-0 z-10">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h1 className="text-xl font-bold">Hello, Technician</h1>
            <p className="text-sm text-gray-500">{format(new Date(), 'EEEE, d MMMM')}</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-500">Today's Earnings</p>
            <p className="text-lg font-bold text-green-600">₹{todayEarnings}</p>
          </div>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2">
          <Badge variant="outline" className="whitespace-nowrap bg-blue-50 text-blue-700 border-blue-200">
            {assignedJobs.length} Active Jobs
          </Badge>
          <Badge variant="outline" className="whitespace-nowrap">
            Rating: 4.9 ★
          </Badge>
        </div>
      </div>

      <div className="container mx-auto px-4 py-4 space-y-4">
        <h2 className="font-semibold text-gray-700">Assigned Jobs</h2>

        {assignedJobs.length === 0 ? (
          <div className="text-center py-10 text-gray-400">
            <CheckCircle className="h-12 w-12 mx-auto mb-2" />
            <p>No active jobs right now</p>
          </div>
        ) : (
          assignedJobs.map((job) => (
            <Card key={job.id} className="overflow-hidden border-l-4 border-l-blue-500 shadow-sm">
              <CardContent className="p-4">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="font-bold text-lg">{job.customer_name}</h3>
                    <div className="flex items-center text-sm text-gray-500 mt-1">
                      <Clock className="h-3 w-3 mr-1" />
                      {job.time_slot}
                    </div>
                  </div>
                  <Badge className={
                    job.status === 'confirmed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                  }>
                    {job.status}
                  </Badge>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-start text-sm">
                    <MapPin className="h-4 w-4 mr-2 text-gray-400 mt-0.5" />
                    <span className="text-gray-700">{job.customer_address || 'No address provided'}</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <Phone className="h-4 w-4 mr-2 text-gray-400" />
                    <a href={`tel:${job.customer_phone}`} className="text-blue-600 font-medium">
                      {job.customer_phone}
                    </a>
                  </div>
                </div>

                <Separator className="my-3" />

                <div className="flex gap-2">
                  <Button
                    className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                    onClick={() => window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(job.customer_address)}`)}
                  >
                    <Navigation className="h-4 w-4 mr-2" />
                    Navigate
                  </Button>

                  {job.status !== 'completed' && (
                    <Button
                      className="flex-1"
                      variant="outline"
                      onClick={() => updateStatus(job.id, 'completed')}
                    >
                      Complete
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
};

export default TechnicianPortal;
