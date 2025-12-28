import SEO from "@/components/SEO";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Clock, MapPin, Users, Award, Heart } from "lucide-react";

const AboutPage = () => {
  return (
    <>
      <SEO 
        title="About Us - Professional Laptop Repair Services | Rapido Laptop Service"
        description="Learn about our expert laptop repair team serving Kukatpally, Miyapur & Hyderabad. 5+ years experience, doorstep service, and 100% customer satisfaction."
        keywords="about laptop repair, professional technicians, doorstep service, Hyderabad laptop experts"
      />
      
      <div className="min-h-screen bg-gradient-to-br from-background to-background/50">
        {/* Hero Section */}
        <section className="py-16 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="outline" className="mb-4 bg-primary/10 text-primary border-primary/20">
              About Our Company
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Your Trusted Laptop Repair Experts
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              We're passionate about bringing your laptops back to life with professional, 
              reliable, and convenient doorstep repair services across Hyderabad.
            </p>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-16 px-4 bg-card/50">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-6">Our Story</h2>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  Started in 2019, we began with a simple mission: to provide high-quality 
                  laptop repair services right at your doorstep. What started as a small 
                  team of passionate technicians has grown into Hyderabad's most trusted 
                  laptop repair service.
                </p>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  We understand how crucial your laptop is for work, studies, and staying 
                  connected. That's why we've built our entire service around convenience, 
                  quality, and trust - ensuring you never have to worry about laptop issues again.
                </p>
                <div className="flex items-center gap-4">
                  <Award className="h-6 w-6 text-primary" />
                  <span className="text-sm font-medium">5+ Years of Excellence</span>
                </div>
              </div>
              <div className="relative">
                <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-primary/10">
                  <CardContent className="p-8">
                    <div className="grid grid-cols-2 gap-6">
                      <div className="text-center">
                        <div className="text-3xl font-bold text-primary mb-2">5000+</div>
                        <div className="text-sm text-muted-foreground">Repairs Completed</div>
                      </div>
                      <div className="text-center">
                        <div className="text-3xl font-bold text-primary mb-2">98%</div>
                        <div className="text-sm text-muted-foreground">Success Rate</div>
                      </div>
                      <div className="text-center">
                        <div className="text-3xl font-bold text-primary mb-2">24hrs</div>
                        <div className="text-sm text-muted-foreground">Average Repair Time</div>
                      </div>
                      <div className="text-center">
                        <div className="text-3xl font-bold text-primary mb-2">100%</div>
                        <div className="text-sm text-muted-foreground">Customer Satisfaction</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-16 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">Why Choose Us?</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                We're not just another repair service. Here's what makes us different:
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <Card className="border-border/50 hover:border-primary/30 transition-colors">
                <CardContent className="p-6 text-center">
                  <MapPin className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="font-semibold text-lg mb-2">Doorstep Service</h3>
                  <p className="text-muted-foreground text-sm">
                    We come to your location - home, office, or anywhere in Hyderabad. 
                    No need to travel or wait in long queues.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-border/50 hover:border-primary/30 transition-colors">
                <CardContent className="p-6 text-center">
                  <Users className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="font-semibold text-lg mb-2">Expert Technicians</h3>
                  <p className="text-muted-foreground text-sm">
                    Our certified technicians have 5+ years of experience with all 
                    laptop brands and models.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-border/50 hover:border-primary/30 transition-colors">
                <CardContent className="p-6 text-center">
                  <Clock className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="font-semibold text-lg mb-2">Quick Turnaround</h3>
                  <p className="text-muted-foreground text-sm">
                    Most repairs completed within 24 hours. Same-day service 
                    available for urgent cases.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-border/50 hover:border-primary/30 transition-colors">
                <CardContent className="p-6 text-center">
                  <CheckCircle className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="font-semibold text-lg mb-2">Quality Guarantee</h3>
                  <p className="text-muted-foreground text-sm">
                    All repairs come with a warranty. We use only genuine parts 
                    and quality components.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-border/50 hover:border-primary/30 transition-colors">
                <CardContent className="p-6 text-center">
                  <Heart className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="font-semibold text-lg mb-2">Customer First</h3>
                  <p className="text-muted-foreground text-sm">
                    Transparent pricing, honest diagnostics, and dedicated 
                    customer support throughout the process.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-border/50 hover:border-primary/30 transition-colors">
                <CardContent className="p-6 text-center">
                  <Award className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="font-semibold text-lg mb-2">Trusted Service</h3>
                  <p className="text-muted-foreground text-sm">
                    Rated 4.9/5 stars by thousands of satisfied customers 
                    across Hyderabad.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Service Areas */}
        <section className="py-16 px-4 bg-card/30">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-foreground mb-4">Service Areas</h2>
            <p className="text-muted-foreground mb-8">
              We proudly serve these areas in Hyderabad with our doorstep laptop repair services:
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                "Kukatpally", "Miyapur", "KPHB", "Pragathi Nagar",
                "Moosapet", "Balanagar", "Jeedimetla", "Nizampet",
                "Bachupally", "Kompally", "Quthbullapur", "Alwal"
              ].map((area) => (
                <Badge key={area} variant="secondary" className="p-2 justify-center">
                  {area}
                </Badge>
              ))}
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="py-16 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-foreground mb-4">Ready to Fix Your Laptop?</h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join thousands of satisfied customers who trust us with their laptop repairs. 
              Get started with a free diagnosis today!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="https://wa.me/919885550404?text=Hi! I need laptop repair service at my location. Can you help?"
                className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-medium hover:bg-primary/90 transition-colors inline-flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                </svg>
                Book via WhatsApp
              </a>
              <a 
                href="tel:+919885550404"
                className="border border-border text-foreground px-8 py-3 rounded-lg font-medium hover:bg-accent transition-colors inline-flex items-center justify-center gap-2"
              >
                Call Now: +91 98855 50404
              </a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default AboutPage;
