import { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { Star, Send, CheckCircle, ThumbsUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import SEO from '@/components/SEO';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const reviewSchema = z.object({
  customer_name: z.string().trim().min(2, "Name must be at least 2 characters").max(100),
  customer_email: z.string().email("Invalid email").optional().or(z.literal('')),
  customer_phone: z.string().regex(/^[6-9]\d{9}$/, "Enter valid 10-digit phone number").optional().or(z.literal('')),
  rating: z.number().min(1).max(5),
  review_text: z.string().trim().min(10, "Review must be at least 10 characters").max(1000),
  service_type: z.string().optional(),
  job_code: z.string().optional(),
});

const SubmitReviewPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const jobCodeFromUrl = searchParams.get('job') || '';
  
  const [formData, setFormData] = useState({
    customer_name: '',
    customer_email: '',
    customer_phone: '',
    rating: 0,
    review_text: '',
    service_type: '',
    job_code: jobCodeFromUrl,
  });
  
  const [hoveredRating, setHoveredRating] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const serviceTypes = [
    "Screen Replacement",
    "Battery Replacement",
    "Keyboard Repair",
    "Motherboard Repair",
    "Software Issues",
    "Virus Removal",
    "Data Recovery",
    "Other"
  ];

  const handleInputChange = (field: string, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    
    try {
      const validatedData = reviewSchema.parse({
        ...formData,
        customer_email: formData.customer_email || undefined,
        customer_phone: formData.customer_phone || undefined,
      });
      
      if (validatedData.rating === 0) {
        setErrors({ rating: 'Please select a rating' });
        return;
      }
      
      setIsSubmitting(true);
      
      const { error } = await supabase.from('customer_reviews').insert({
        customer_name: validatedData.customer_name,
        customer_email: validatedData.customer_email || null,
        customer_phone: validatedData.customer_phone || null,
        rating: validatedData.rating,
        review_text: validatedData.review_text,
        service_type: validatedData.service_type || null,
        job_code: formData.job_code || null,
        verified_purchase: !!formData.job_code,
      });
      
      if (error) throw error;
      
      setIsSubmitted(true);
      toast.success('Thank you for your review!');
      
    } catch (error) {
      if (error instanceof z.ZodError) {
        const fieldErrors: Record<string, string> = {};
        error.errors.forEach(err => {
          if (err.path[0]) {
            fieldErrors[err.path[0] as string] = err.message;
          }
        });
        setErrors(fieldErrors);
      } else {
        console.error('Error submitting review:', error);
        toast.error('Failed to submit review. Please try again.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <>
        <SEO 
          title="Thank You for Your Review | Rapido Laptop Service"
          description="Thank you for sharing your experience with Rapido Laptop Service."
        />
        <Header />
        <main className="min-h-screen bg-gradient-to-b from-background to-muted py-12">
          <div className="container mx-auto px-4 max-w-lg">
            <Card className="text-center">
              <CardContent className="pt-12 pb-8">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-12 h-12 text-green-600" />
                </div>
                <h1 className="text-2xl font-bold text-foreground mb-4">Thank You!</h1>
                <p className="text-muted-foreground mb-6">
                  Your review has been submitted successfully. We truly appreciate your feedback and it helps us serve you better.
                </p>
                <div className="flex gap-4 justify-center">
                  <Button onClick={() => navigate('/')}>
                    Back to Home
                  </Button>
                  <Button variant="outline" onClick={() => setIsSubmitted(false)}>
                    Submit Another Review
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <SEO 
        title="Share Your Experience | Rapido Laptop Service"
        description="Share your honest review about Rapido Laptop Service. Your feedback helps us improve and helps others make informed decisions."
      />
      <Header />
      <main className="min-h-screen bg-gradient-to-b from-background to-muted py-12">
        <div className="container mx-auto px-4 max-w-2xl">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-4">
              <ThumbsUp className="w-4 h-4" />
              <span className="text-sm font-medium">Share Your Experience</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
              We Value Your Feedback
            </h1>
            <p className="text-muted-foreground">
              Your honest review helps us improve and helps others make informed decisions
            </p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Write a Review</CardTitle>
              <CardDescription>
                All fields marked with * are required
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Rating */}
                <div className="space-y-2">
                  <Label>Your Rating *</Label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => handleInputChange('rating', star)}
                        onMouseEnter={() => setHoveredRating(star)}
                        onMouseLeave={() => setHoveredRating(0)}
                        className="p-1 transition-transform hover:scale-110"
                      >
                        <Star
                          className={`w-8 h-8 ${
                            star <= (hoveredRating || formData.rating)
                              ? 'fill-yellow-400 text-yellow-400'
                              : 'text-gray-300'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                  {errors.rating && (
                    <p className="text-sm text-destructive">{errors.rating}</p>
                  )}
                  <p className="text-sm text-muted-foreground">
                    {formData.rating === 1 && "Poor"}
                    {formData.rating === 2 && "Fair"}
                    {formData.rating === 3 && "Good"}
                    {formData.rating === 4 && "Very Good"}
                    {formData.rating === 5 && "Excellent!"}
                  </p>
                </div>

                {/* Name */}
                <div className="space-y-2">
                  <Label htmlFor="name">Your Name *</Label>
                  <Input
                    id="name"
                    placeholder="Enter your name"
                    value={formData.customer_name}
                    onChange={(e) => handleInputChange('customer_name', e.target.value)}
                    className={errors.customer_name ? 'border-destructive' : ''}
                  />
                  {errors.customer_name && (
                    <p className="text-sm text-destructive">{errors.customer_name}</p>
                  )}
                </div>

                {/* Email & Phone */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email (Optional)</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your@email.com"
                      value={formData.customer_email}
                      onChange={(e) => handleInputChange('customer_email', e.target.value)}
                      className={errors.customer_email ? 'border-destructive' : ''}
                    />
                    {errors.customer_email && (
                      <p className="text-sm text-destructive">{errors.customer_email}</p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone (Optional)</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="9876543210"
                      value={formData.customer_phone}
                      onChange={(e) => handleInputChange('customer_phone', e.target.value)}
                      className={errors.customer_phone ? 'border-destructive' : ''}
                    />
                    {errors.customer_phone && (
                      <p className="text-sm text-destructive">{errors.customer_phone}</p>
                    )}
                  </div>
                </div>

                {/* Service Type */}
                <div className="space-y-2">
                  <Label>Service Type (Optional)</Label>
                  <Select
                    value={formData.service_type}
                    onValueChange={(value) => handleInputChange('service_type', value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select the service you received" />
                    </SelectTrigger>
                    <SelectContent>
                      {serviceTypes.map((service) => (
                        <SelectItem key={service} value={service}>
                          {service}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Job Code */}
                <div className="space-y-2">
                  <Label htmlFor="jobCode">Job Code (Optional)</Label>
                  <Input
                    id="jobCode"
                    placeholder="Enter your job code if you have one"
                    value={formData.job_code}
                    onChange={(e) => handleInputChange('job_code', e.target.value)}
                  />
                  <p className="text-xs text-muted-foreground">
                    Adding your job code helps verify your review
                  </p>
                </div>

                {/* Review Text */}
                <div className="space-y-2">
                  <Label htmlFor="review">Your Review *</Label>
                  <Textarea
                    id="review"
                    placeholder="Tell us about your experience with our service..."
                    rows={5}
                    value={formData.review_text}
                    onChange={(e) => handleInputChange('review_text', e.target.value)}
                    className={errors.review_text ? 'border-destructive' : ''}
                  />
                  {errors.review_text && (
                    <p className="text-sm text-destructive">{errors.review_text}</p>
                  )}
                  <p className="text-xs text-muted-foreground">
                    {formData.review_text.length}/1000 characters
                  </p>
                </div>

                {/* Submit Button */}
                <Button 
                  type="submit" 
                  className="w-full" 
                  size="lg"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" />
                      Submit Review
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Trust Note */}
          <p className="text-center text-sm text-muted-foreground mt-6">
            Your review will be visible after moderation. We publish all genuine reviews, positive or negative.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default SubmitReviewPage;
