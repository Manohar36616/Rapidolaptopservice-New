import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  MapPin, Phone, Clock, DollarSign, Calendar, Navigation,
  CheckCircle, ChevronRight, History, Play, AlertCircle, KeyRound, X, Camera, Image as ImageIcon
} from "lucide-react";
import { format } from "date-fns";
import { Booking } from "@/types/db";
import { Skeleton } from "@/components/ui/skeleton";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const TechnicianPortal = () => {
  const { user, hasRole, loading: authLoading } = useAuth();
  const [activeJobs, setActiveJobs] = useState<Booking[]>([]);
  const [historyJobs, setHistoryJobs] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [todayEarnings, setTodayEarnings] = useState(0);
  const [verificationJob, setVerificationJob] = useState<Booking | null>(null);
  const [enteredCode, setEnteredCode] = useState("");
  const [estimateJob, setEstimateJob] = useState<Booking | null>(null);
  const [completionJob, setCompletionJob] = useState<Booking | null>(null);
  const [priceInput, setPriceInput] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    if (!authLoading && user) {
      if (!hasRole('technician') && !hasRole('admin')) {
        navigate('/');
        return;
      }
      fetchDashboardData();

      // Real-time subscription for jobs
      const channel = supabase
        .channel('technician-jobs')
        .on(
          'postgres_changes',
          { event: '*', schema: 'public', table: 'bookings' },
          () => {
            fetchDashboardData(); // Refresh on changes
          }
        )
        .subscribe();

      return () => {
        supabase.removeChannel(channel);
      };
    }
  }, [user, authLoading, hasRole, navigate]);

  const fetchDashboardData = async () => {
    try {
      if (!user) return;

      // Fetch jobs assigned to this technician or all for admin
      let query = supabase.from('bookings').select('*');

      if (!hasRole('admin')) {
        // First find the technician profile by phone
        const { data: techProfile } = await supabase
          .from('users')
          .select('phone')
          .eq('id', user.id)
          .single();

        if (techProfile?.phone) {
          const { data: technician } = await supabase
            .from('technicians')
            .select('id')
            .eq('phone', techProfile.phone)
            .single();

          if (technician) {
            query = query.eq('technician_id', technician.id);
          } else {
            // Fallback to legacy field if needed
            query = query.or(`technician_id.eq.${user.id},professional_id.eq.${user.id}`);
          }
        }
      }

      const { data: jobs, error } = await query.order('created_at', { ascending: false });

      if (error) throw error;

      const typedJobs = jobs as Booking[];

      // Updated statuses
      const active = typedJobs.filter(j => ['BOOKED', 'ASSIGNED', 'IN_PROGRESS'].includes(j.status));
      const history = typedJobs.filter(j => ['COMPLETED', 'CANCELLED'].includes(j.status));

      setActiveJobs(active);
      setHistoryJobs(history);

      const earnings = history
        .filter(j => j.status === 'COMPLETED' && j.created_at.startsWith(format(new Date(), 'yyyy-MM-dd')))
        .reduce((acc, job) => acc + Number(job.total_amount || 0), 0);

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
        .update({ status: newStatus as any })
        .eq('id', jobId);

      if (error) throw error;

      toast({
        title: "Status Updated",
        description: `Job marked as ${newStatus}`,
        className: "bg-emerald-50 border-emerald-200 text-emerald-800"
      });
      fetchDashboardData();
    } catch (e) {
      toast({ title: "Update Failed", variant: "destructive" });
    }
  };

  const updateEstimate = async () => {
    if (!estimateJob || !priceInput) return;

    try {
      const { error } = await supabase
        .from('bookings')
        .update({ estimated_price: Number(priceInput) })
        .eq('id', estimateJob.id);

      if (error) throw error;

      toast({
        title: "Estimate Updated",
        description: `Estimate set to ₹${priceInput}`,
      });
      setEstimateJob(null);
      setPriceInput("");
      fetchDashboardData();
    } catch (e) {
      toast({ title: "Update Failed", variant: "destructive" });
    }
  };

  const completeJob = async () => {
    if (!completionJob || !priceInput) return;

    try {
      const { error } = await supabase
        .from('bookings')
        .update({
          status: 'COMPLETED',
          total_amount: Number(priceInput)
        })
        .eq('id', completionJob.id);

      if (error) throw error;

      toast({
        title: "Job Completed",
        description: `Final invoice amount: ₹${priceInput}`,
      });
      setCompletionJob(null);
      setPriceInput("");
      fetchDashboardData();
    } catch (e) {
      toast({ title: "Update Failed", variant: "destructive" });
    }
  };

  const handleStartJob = async () => {
    if (!verificationJob) return;

    // Use job_start_code instead of legacy job_code
    if (enteredCode === verificationJob.job_start_code || enteredCode === verificationJob.job_code) {
      await updateStatus(verificationJob.id, 'IN_PROGRESS');
      setVerificationJob(null);
      setEnteredCode("");
    } else {
      toast({
        title: "Invalid Job Code",
        description: "The code you entered is incorrect. Please check with the customer.",
        variant: "destructive"
      });
    }
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen pt-24 px-4 bg-slate-50">
        <div className="max-w-md mx-auto space-y-4">
          <Skeleton className="h-40 w-full rounded-2xl" />
          <Skeleton className="h-60 w-full rounded-2xl" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 pb-24 bg-slate-50/50">
      {/* Premium Header */}
      <div className="bg-white/80 backdrop-blur-md sticky top-0 z-20 border-b border-slate-100 mb-4">
        <div className="max-w-md mx-auto p-4 flex justify-between items-center">
          <div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">Partner Portal</h1>
            <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">{format(new Date(), 'EEEE, d MMMM')}</p>
          </div>
          <div className="text-right bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-100">
            <p className="text-[10px] text-emerald-600 font-bold uppercase tracking-tight">Today's Earnings</p>
            <p className="text-lg font-bold text-emerald-700 leading-tight">₹{todayEarnings}</p>
          </div>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4">
        <Tabs defaultValue="active" className="w-full">
          <TabsList className="w-full grid grid-cols-2 mb-6 bg-slate-100 p-1 rounded-2xl h-11">
            <TabsTrigger value="active" className="rounded-xl data-[state=active]:bg-white data-[state=active]:shadow-sm">Active Jobs</TabsTrigger>
            <TabsTrigger value="history" className="rounded-xl data-[state=active]:bg-white data-[state=active]:shadow-sm">History</TabsTrigger>
          </TabsList>

          <TabsContent value="active" className="space-y-4 outline-none">
            {activeJobs.length === 0 ? (
              <div className="text-center py-16 px-6 bg-white rounded-3xl border border-dashed border-slate-200">
                <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="h-8 w-8 text-slate-300" />
                </div>
                <h3 className="font-bold text-slate-800">No active jobs</h3>
                <p className="text-sm text-slate-500 mt-1">Enjoy your free time or check back later!</p>
              </div>
            ) : (
              activeJobs.map((job) => (
                <Card key={job.id} className="overflow-hidden border-none shadow-sm bg-white rounded-3xl">
                  <CardContent className="p-5">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <Badge className={`text-[10px] uppercase font-bold px-1.5 h-5 ${job.status === 'BOOKED' ? 'bg-slate-100 text-slate-700' :
                            job.status === 'ASSIGNED' ? 'bg-blue-50 text-blue-700 border-blue-100' :
                              job.status === 'IN_PROGRESS' ? 'bg-amber-50 text-amber-700 border-amber-100' :
                                'bg-slate-100 text-slate-600'
                            }`}>
                            {job.status}
                          </Badge>
                          <span className="text-[10px] font-mono text-slate-400">#{job.job_code}</span>
                        </div>
                        <h3 className="font-bold text-lg text-slate-900 leading-tight">{job.customer_name}</h3>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-slate-800">₹{job.total_amount}</div>
                        <div className="text-[10px] text-slate-400 font-medium">{job.time_slot}</div>
                      </div>
                    </div>

                    {/* Service Items List */}
                    <div className="mb-4 bg-slate-50 p-3 rounded-xl border border-slate-100">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Service Required</p>
                      <div className="space-y-1">
                        {job.service_items && job.service_items.length > 0 ? (
                          job.service_items.map((item: any, idx: number) => (
                            <div key={idx} className="flex justify-between items-center text-sm">
                              <span className="font-medium text-slate-700">{item.name}</span>
                              <span className="text-slate-500 text-xs">₹{item.price}</span>
                            </div>
                          ))
                        ) : (
                          <p className="text-sm text-slate-500 italic">No service details provided.</p>
                        )}
                      </div>
                    </div>

                    <div className="space-y-3 mb-6">
                      <div className="flex items-start text-sm">
                        <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center mr-3 mt-0.5">
                          <MapPin className="h-4 w-4 text-slate-400" />
                        </div>
                        <div className="flex-1">
                          <p className="text-slate-700 font-medium leading-relaxed">{job.customer_address}</p>
                          {job.landmark && <p className="text-xs text-slate-400 mt-0.5">Near {job.landmark}</p>}
                        </div>
                      </div>
                      <div className="flex items-center text-sm">
                        <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center mr-3">
                          <Phone className="h-4 w-4 text-slate-400" />
                        </div>
                        <a href={`tel:${job.customer_phone}`} className="text-blue-600 font-bold decoration-2 underline-offset-4 hover:underline">
                          {job.customer_phone}
                        </a>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <Button
                        variant="secondary"
                        className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-2xl h-11 font-bold transition-all"
                        onClick={() => window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(job.customer_address)}`)}
                      >
                        <Navigation className="h-4 w-4 mr-2" />
                        Navigate
                      </Button>

                      {['BOOKED', 'ASSIGNED'].includes(job.status) && (
                        <Button
                          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl h-11 font-bold shadow-lg shadow-blue-200"
                          onClick={() => setVerificationJob(job)}
                        >
                          <Play className="h-4 w-4 mr-2" />
                          Start Job
                        </Button>
                      )}

                      {job.status === 'IN_PROGRESS' && (
                        <div className="space-y-3 flex-1">
                          <Button
                            variant="outline"
                            className="w-full border-blue-200 text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-2xl h-11 font-bold mb-2"
                            onClick={() => {
                              setEstimateJob(job);
                              setPriceInput(job.estimated_price?.toString() || "");
                            }}
                          >
                            <DollarSign className="h-4 w-4 mr-2" />
                            {job.estimated_price ? 'Update Estimate' : 'Set Estimate'}
                          </Button>
                          <Button
                            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl h-11 font-bold shadow-lg shadow-emerald-200"
                            onClick={() => {
                              setCompletionJob(job);
                              setPriceInput(""); // Clear for final amount entry
                            }}
                          >
                            <CheckCircle className="h-4 w-4 mr-2" />
                            Complete Job
                          </Button>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </TabsContent>

          <TabsContent value="history" className="space-y-3 outline-none">
            {historyJobs.map((job) => (
              <div key={job.id} className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${job.status === 'COMPLETED' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'
                    }`}>
                    {job.status === 'COMPLETED' ? <CheckCircle className="h-5 w-5" /> : <AlertCircle className="h-5 w-5" />}
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-slate-800">{job.customer_name}</h4>
                    <p className="text-[10px] text-slate-400 font-medium uppercase tracking-tight">
                      {format(new Date(job.created_at), 'MMM d, yyyy')} • #{job.job_code}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-slate-800 text-sm">₹{job.total_amount}</div>
                  <Badge variant="secondary" className="text-[9px] p-0 font-bold uppercase text-slate-400">
                    {job.status}
                  </Badge>
                </div>
              </div>
            ))}
          </TabsContent>
        </Tabs>
      </div>

      {/* Verification Modal */}
      <Dialog open={!!verificationJob} onOpenChange={(open) => !open && setVerificationJob(null)}>
        <DialogContent className="sm:max-w-md rounded-3xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <KeyRound className="h-5 w-5 text-blue-600" />
              Verify Job Code
            </DialogTitle>
            <DialogDescription>
              Please enter the 6-digit job code provided by the customer to start this service.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <Label htmlFor="jobCode" className="text-sm font-bold text-slate-700 mb-2 block">
              6-Digit Job Code
            </Label>
            <Input
              id="jobCode"
              placeholder="000000"
              maxLength={6}
              value={enteredCode}
              onChange={(e) => setEnteredCode(e.target.value.replace(/\D/g, ''))}
              className="text-2xl tracking-[0.5em] font-mono text-center h-14 rounded-2xl border-slate-200 focus:border-blue-500 focus:ring-blue-500"
            />
          </div>
          <DialogFooter className="flex gap-2 sm:gap-0">
            <Button
              variant="secondary"
              className="flex-1 rounded-xl h-11 font-bold"
              onClick={() => setVerificationJob(null)}
            >
              Cancel
            </Button>
            <Button
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white rounded-xl h-11 font-bold"
              onClick={handleStartJob}
              disabled={enteredCode.length !== 6}
            >
              Verify & Start
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Estimate Modal */}
      <Dialog open={!!estimateJob} onOpenChange={(open) => !open && setEstimateJob(null)}>
        <DialogContent className="sm:max-w-md rounded-3xl">
          <DialogHeader>
            <DialogTitle>Update Repair Estimate</DialogTitle>
            <DialogDescription>
              Enter the estimated cost for this repair. The customer will see this on their dashboard.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <Label className="text-sm font-bold text-slate-700 mb-2 block">Estimated Amount (₹)</Label>
            <Input
              type="number"
              placeholder="0.00"
              value={priceInput}
              onChange={(e) => setPriceInput(e.target.value)}
              className="text-2xl font-bold h-14 rounded-2xl"
            />
          </div>
          <DialogFooter>
            <Button onClick={() => setEstimateJob(null)} variant="secondary" className="rounded-xl font-bold">Cancel</Button>
            <Button onClick={updateEstimate} className="bg-blue-600 text-white rounded-xl font-bold">Update Estimate</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Completion Modal */}
      <Dialog open={!!completionJob} onOpenChange={(open) => !open && setCompletionJob(null)}>
        <DialogContent className="sm:max-w-md rounded-3xl">
          <DialogHeader>
            <DialogTitle>Finalize Job & Invoice</DialogTitle>
            <DialogDescription>
              Enter the final amount to be charged. This will mark the job as completed.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4 space-y-4">
            <div className="space-y-2">
              <Label className="text-sm font-bold text-slate-700 block">Final Bill Amount (₹)</Label>
              <Input
                type="number"
                placeholder="0.00"
                value={priceInput}
                onChange={(e) => setPriceInput(e.target.value)}
                className="text-2xl font-bold h-14 rounded-2xl border-slate-200"
              />
              <p className="text-[10px] text-slate-400">Total amount paid by the customer.</p>
            </div>

            <div className="space-y-2">
              <Label className="text-sm font-bold text-slate-700 block">Spare Parts Cost (₹)</Label>
              <Input
                type="number"
                placeholder="0.00"
                value={sparePriceInput}
                onChange={(e) => setSparePriceInput(e.target.value)}
                className="text-xl font-bold h-12 rounded-2xl border-slate-200 bg-rose-50/30"
              />
              <p className="text-[10px] text-rose-400">How much did you spend on spares for this job?</p>
            </div>
          </div>
          <DialogFooter>
            <Button onClick={() => setCompletionJob(null)} variant="secondary" className="rounded-xl font-bold">Cancel</Button>
            <Button onClick={completeJob} className="bg-emerald-600 text-white rounded-xl font-bold">Confirm & Complete</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default TechnicianPortal;
