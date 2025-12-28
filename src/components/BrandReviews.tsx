import { Star, CheckCircle } from "lucide-react";

interface Review {
    id: number;
    name: string;
    brand: string;
    rating: number;
    text: string;
    date: string;
    model: string;
}

const reviews: Review[] = [
    {
        id: 1,
        name: "Rajesh K.",
        brand: "Dell",
        rating: 5,
        text: "My Dell Inspiron had a broken hinge. They fixed it at my home in 45 mins. Very professional technician.",
        date: "2 days ago",
        model: "Dell Inspiron 15"
    },
    {
        id: 2,
        name: "Sneha P.",
        brand: "HP",
        rating: 5,
        text: "Excellent service for my HP Pavilion battery replacement. Genuine part provided with warranty.",
        date: "1 week ago",
        model: "HP Pavilion x360"
    },
    {
        id: 3,
        name: "Amit B.",
        brand: "Apple",
        rating: 5,
        text: "Saved me a trip to the service center. Replaced my MacBook Air screen perfectly.",
        date: "3 days ago",
        model: "MacBook Air M1"
    },
    {
        id: 4,
        name: "Karthik R.",
        brand: "Lenovo",
        rating: 4,
        text: "Good keyboard replacement for my ThinkPad. Technician came on time.",
        date: "2 weeks ago",
        model: "Lenovo ThinkPad E14"
    },
    {
        id: 5,
        name: "Priya S.",
        brand: "Dell",
        rating: 5,
        text: "Dell service center asked for 1 week. These guys did it in 2 hours. Best laptop repair in Hyderabad.",
        date: "Just now",
        model: "Dell Vostro"
    },
    {
        id: 6,
        name: "Vikram M.",
        brand: "HP",
        rating: 5,
        text: "Fixed my HP envy display flickering issue. Very knowledgeable person.",
        date: "Yesterday",
        model: "HP Envy"
    },
    {
        id: 7,
        name: "Ananya G.",
        brand: "Apple",
        rating: 5,
        text: "My MacBook Pro wasn't turning on. They diagnosing the motherboard issue and fixed it.",
        date: "5 days ago",
        model: "MacBook Pro 2019"
    }
];

export default function BrandReviews({ brand }: { brand?: string }) {
    // If brand is provided, filter. Else show all.
    // Case insensitive match
    const filteredReviews = brand
        ? reviews.filter(r => r.brand.toLowerCase() === brand.toLowerCase())
        : reviews;

    // If strict filtering yields few results, maybe fallback or show generic? 
    // For now, let's just show what we have.

    return (
        <section className="py-12 bg-slate-50">
            <div className="container mx-auto px-4 max-w-6xl">
                <h2 className="text-3xl font-bold text-center mb-8">
                    {brand ? `${brand} Users Love Us` : "Customer Reviews"}
                </h2>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredReviews.map((review) => (
                        <div key={review.id} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center gap-2">
                                    <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center font-bold text-slate-600">
                                        {review.name[0]}
                                    </div>
                                    <div>
                                        <p className="font-semibold text-slate-800">{review.name}</p>
                                        <p className="text-xs text-slate-500">{review.date}</p>
                                    </div>
                                </div>
                                <div className="flex-shrink-0">
                                    <span className="text-xs font-mono bg-blue-50 text-blue-600 px-2 py-1 rounded border border-blue-100">
                                        {review.model}
                                    </span>
                                </div>
                            </div>

                            <div className="flex text-amber-400 mb-3">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} className={`w-4 h-4 ${i < review.rating ? "fill-current" : "text-slate-300"}`} />
                                ))}
                            </div>

                            <p className="text-slate-600 text-sm leading-relaxed">
                                "{review.text}"
                            </p>

                            <div className="mt-4 flex items-center gap-1 text-xs text-green-600 font-medium">
                                <CheckCircle className="w-3 h-3" /> Verified Booking
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
