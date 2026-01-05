import { useState } from "react";
import { format } from "date-fns";
import { CalendarIcon, Loader2, Plus } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { services } from "@/data/services"; // Import available services
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const formSchema = z.object({
    customer_name: z.string().min(2, "Name is required"),
    customer_phone: z.string().min(10, "Phone number must be at least 10 digits"),
    service_id: z.string({ required_error: "Please select a service" }),
    booking_date: z.date({ required_error: "Date is required" }),
    time_slot: z.string({ required_error: "Time slot is required" }),
    customer_address: z.string().min(5, "Address is required"),
    source: z.string(),
});

interface CreateBookingDialogProps {
    onBookingCreated?: () => void;
}

export default function CreateBookingDialog({ onBookingCreated }: CreateBookingDialogProps) {
    const [open, setOpen] = useState(false);
    const { toast } = useToast();

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            customer_name: "",
            customer_phone: "",
            customer_address: "",
            time_slot: "10:00 AM - 12:00 PM",
            source: "Phone Call",
        },
    });

    const onSubmit = async (values: z.infer<typeof formSchema>) => {
        try {
            const selectedService = services.find(s => s.id === values.service_id);
            if (!selectedService) throw new Error("Invalid service selected");

            // Generate a simple job code
            const jobCode = `JOB-${Math.floor(100000 + Math.random() * 900000)}`;
            // Use crypto.randomUUID() if available, or a fallback for job_id
            const jobId = crypto.randomUUID ? crypto.randomUUID() : `job-${Date.now()}`;
            // Generate a 6-digit start code
            const startCode = Math.floor(100000 + Math.random() * 900000).toString();

            const bookingPayload = {
                customer_name: values.customer_name,
                customer_phone: values.customer_phone,
                customer_address: values.customer_address,
                booking_date: values.booking_date.toISOString(),
                time_slot: values.time_slot,
                service_items: [selectedService],
                status: 'BOOKED',
                job_code: jobCode,
                job_id: jobId,
                job_start_code: startCode, // Added start code
                total_amount: selectedService.price,
                payment_method: 'CASH',
                subtotal: selectedService.price,
                service_fee: 49,
                gst_amount: 0,
                special_instructions: `Source: ${values.source}`,
            };

            console.log("Submitting Booking Payload:", bookingPayload);

            const { data, error } = await supabase.from('bookings').insert(bookingPayload).select();

            if (error) {
                console.error("Supabase Insert Error:", error);
                throw error;
            }

            console.log("Insert Success:", data);

            toast({
                title: "Booking Created",
                description: `Job ${jobCode} created successfully.`,
            });

            if (onBookingCreated) {
                onBookingCreated();
            }

            setOpen(false);
            form.reset();
        } catch (error) {
            console.error("Detailed Error:", error);
            const errorMessage = error instanceof Error ? error.message : "Unknown database error";
            toast({
                title: "Failed to create booking",
                description: `Error: ${errorMessage}. Check console for details.`,
                variant: "destructive",
            });
        }
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button className="bg-slate-900 hover:bg-slate-800 gap-2">
                    <Plus className="w-4 h-4" />
                    New Booking
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px] overflow-y-auto max-h-[90vh]">
                <DialogHeader>
                    <DialogTitle>Create New Booking</DialogTitle>
                    <DialogDescription>
                        Manually create a job for phone calls, WhatsApp, or walk-ins.
                    </DialogDescription>
                </DialogHeader>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 pt-4">
                        <FormField
                            control={form.control}
                            name="source"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Source</FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Source" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            <SelectItem value="Phone Call">Phone Call</SelectItem>
                                            <SelectItem value="WhatsApp">WhatsApp</SelectItem>
                                            <SelectItem value="Walk-in">Walk-in</SelectItem>
                                            <SelectItem value="Referral">Referral</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <div className="grid grid-cols-2 gap-4">
                            <FormField
                                control={form.control}
                                name="customer_name"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Customer Name</FormLabel>
                                        <FormControl>
                                            <Input placeholder="John Doe" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="customer_phone"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Phone Number</FormLabel>
                                        <FormControl>
                                            <Input placeholder="9876543210" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>

                        <FormField
                            control={form.control}
                            name="service_id"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Service Required</FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select Service" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            {services.map((service) => (
                                                <SelectItem key={service.id} value={service.id}>
                                                    {service.name} (₹{service.price})
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <div className="grid grid-cols-2 gap-4">
                            <FormField
                                control={form.control}
                                name="booking_date"
                                render={({ field }) => (
                                    <FormItem className="flex flex-col">
                                        <FormLabel>Date</FormLabel>
                                        <Popover>
                                            <PopoverTrigger asChild>
                                                <FormControl>
                                                    <Button
                                                        variant={"outline"}
                                                        className={cn(
                                                            "w-full pl-3 text-left font-normal",
                                                            !field.value && "text-muted-foreground"
                                                        )}
                                                    >
                                                        {field.value ? (
                                                            format(field.value, "PPP")
                                                        ) : (
                                                            <span>Pick a date</span>
                                                        )}
                                                        <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                                    </Button>
                                                </FormControl>
                                            </PopoverTrigger>
                                            <PopoverContent className="w-auto p-0" align="start">
                                                <Calendar
                                                    mode="single"
                                                    selected={field.value}
                                                    onSelect={field.onChange}
                                                    disabled={(date) =>
                                                        date < new Date()
                                                    }
                                                    initialFocus
                                                />
                                            </PopoverContent>
                                        </Popover>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="time_slot"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Time Slot</FormLabel>
                                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                                            <FormControl>
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Select Slot" />
                                                </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                                <SelectItem value="10:00 AM - 12:00 PM">10 AM - 12 PM</SelectItem>
                                                <SelectItem value="12:00 PM - 02:00 PM">12 PM - 02 PM</SelectItem>
                                                <SelectItem value="02:00 PM - 04:00 PM">02 PM - 04 PM</SelectItem>
                                                <SelectItem value="04:00 PM - 06:00 PM">04 PM - 06 PM</SelectItem>
                                            </SelectContent>
                                        </Select>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>

                        <FormField
                            control={form.control}
                            name="customer_address"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Address / Location</FormLabel>
                                    <FormControl>
                                        <Textarea
                                            placeholder="Enter full address or area..."
                                            className="resize-none"
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700" disabled={form.formState.isSubmitting}>
                            {form.formState.isSubmitting ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Creating...
                                </>
                            ) : (
                                "Create Booking"
                            )}
                        </Button>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
}
