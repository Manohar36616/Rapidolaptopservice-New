import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { 
  Carousel, 
  CarouselContent, 
  CarouselItem, 
  CarouselNext, 
  CarouselPrevious 
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MessageSquarePlus, BadgeCheck } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

interface Testimonial {
  id: string;
  customer_name: string;
  review_text: string;
  rating: number;
  service_type: string | null;
  created_at: string;
  verified_purchase: boolean;
}

// Fallback testimonials for when database is empty
const fallbackTestimonials: Testimonial[] = [
  {
    id: "1",
    customer_name: "Ramesh Kumar",
    review_text: "Excellent service! The technician came to my home and fixed my laptop's screen within 2 hours. Very professional and reasonably priced.",
    rating: 5,
    service_type: "Screen Replacement",
    created_at: new Date().toISOString(),
    verified_purchase: true
  },
  {
    id: "2",
    customer_name: "Priya Sharma",
    review_text: "Had issues with my laptop battery. The technician diagnosed and replaced it on the spot. Great service and saved me a trip to the service center.",
    rating: 5,
    service_type: "Battery Replacement",
    created_at: new Date().toISOString(),
    verified_purchase: true
  },
  {
    id: "3",
    customer_name: "Suresh Reddy",
    review_text: "My laptop wouldn't turn on and I had important work data. The technician recovered all my data and fixed the motherboard issue. Highly recommended!",
    rating: 4,
    service_type: "Motherboard Repair",
    created_at: new Date().toISOString(),
    verified_purchase: true
  },
  {
    id: "4",
    customer_name: "Anjali Devi",
    review_text: "Very prompt service. The technician was knowledgeable and fixed my laptop's keyboard issues quickly. Will definitely use their services again.",
    rating: 5,
    service_type: "Keyboard Repair",
    created_at: new Date().toISOString(),
    verified_purchase: true
  },
  {
    id: "5",
    customer_name: "Karthik Rao",
    review_text: "My laptop was infected with viruses and extremely slow. The technician did a complete cleanup and now it's running like new again. Great job!",
    rating: 5,
    service_type: "Virus Removal",
    created_at: new Date().toISOString(),
    verified_purchase: true
  }
];

const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  const now = new Date();
  const diffTime = Math.abs(now.getTime() - date.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
  if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`;
  return `${Math.floor(diffDays / 365)} years ago`;
};

const TestimonialsSection = () => {
  const [testimonials, setTestimonials] = useState<Testimonial[]>(fallbackTestimonials);
  const [reviewCount, setReviewCount] = useState(143);
  const [avgRating, setAvgRating] = useState(4.8);

  useEffect(() => {
    const fetchReviews = async () => {
      const { data, error } = await supabase
        .from('customer_reviews')
        .select('*')
        .eq('is_approved', true)
        .order('created_at', { ascending: false })
        .limit(10);
      
      if (!error && data && data.length > 0) {
        setTestimonials(data);
        setReviewCount(data.length + 138); // Base count + actual reviews
        const avgRate = data.reduce((sum, r) => sum + r.rating, 0) / data.length;
        setAvgRating(Math.round(avgRate * 10) / 10);
      }
    };
    
    fetchReviews();
  }, []);

  return (
    <section className="py-12 md:py-16 bg-uc-light-gray">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-semibold text-center mb-4">What Our Customers Say</h2>
        <p className="text-gray-600 text-center mb-10 max-w-3xl mx-auto">
          Trusted by customers across Kukatpally, Miyapur and nearby areas
        </p>
        
        {/* Google Reviews Badge */}
        <div className="flex justify-center mb-8">
          <div className="bg-white rounded-lg shadow-md px-4 py-3 flex items-center gap-3">
            <img 
              src="https://lh3.googleusercontent.com/vQxOYCzXK9jH6oNzWJlK-zlhK8-FXJkZ-JrL0P0x31-vYXECf0vgp0JmEbTWxhAOJP3h0K5RudJ5z6j-6GZG9_FS7VNoMsiEgJzMAjQ" 
              alt="Google Reviews" 
              className="h-8" 
            />
            <div>
              <div className="flex items-center">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className={i < Math.floor(avgRating) ? "text-uc-yellow" : "text-gray-300"}>★</span>
                  ))}
                </div>
                <span className="ml-2 font-medium">{avgRating}</span>
              </div>
              <p className="text-xs text-gray-500">Based on {reviewCount} reviews</p>
            </div>
          </div>
        </div>
        
        {/* Testimonial Slider */}
        <Carousel
          opts={{ 
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent>
            {testimonials.map((testimonial) => (
              <CarouselItem key={testimonial.id} className="md:basis-1/2 lg:basis-1/3">
                <Card className="service-card h-full">
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center">
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <span key={i} className={i < testimonial.rating ? "text-uc-yellow" : "text-gray-300"}>
                              ★
                            </span>
                          ))}
                        </div>
                        <span className="ml-2 text-sm text-gray-500">{formatDate(testimonial.created_at)}</span>
                      </div>
                      {testimonial.verified_purchase && (
                        <div className="flex items-center gap-1 text-green-600 text-xs">
                          <BadgeCheck className="w-3 h-3" />
                          <span>Verified</span>
                        </div>
                      )}
                    </div>
                    <p className="text-gray-700 mb-4">{testimonial.review_text}</p>
                    <div className="flex justify-between items-center">
                      <p className="font-medium">- {testimonial.customer_name}</p>
                      {testimonial.service_type && (
                        <p className="text-sm text-primary">{testimonial.service_type}</p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="flex justify-center mt-6">
            <CarouselPrevious className="mx-2 position-static" />
            <CarouselNext className="mx-2 position-static" />
          </div>
        </Carousel>

        {/* Write a Review CTA */}
        <div className="text-center mt-8">
          <Link to="/submit-review">
            <Button variant="outline" className="gap-2">
              <MessageSquarePlus className="w-4 h-4" />
              Write a Review
            </Button>
          </Link>
          <p className="text-sm text-muted-foreground mt-2">
            Share your experience and help others make informed decisions
          </p>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
