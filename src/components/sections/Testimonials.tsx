import { Star } from "lucide-react";

export default function Testimonials() {
  const reviews = [
    {
      name: "Alex M.",
      rating: 5,
      text: "Best haircut I've had in years. John really knows his craft. The atmosphere is top notch.",
    },
    {
      name: "David K.",
      rating: 5,
      text: "Great vibes, professional service. The hot towel shave is a must-try.",
    },
    {
      name: "Michael R.",
      rating: 5,
      text: "Booking was easy, and the appointment started right on time. Highly recommend.",
    },
  ];

  return (
    <section id="reviews" className="py-12 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
            Client Reviews
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            See what our customers are saying about us.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-background p-8 rounded-lg shadow-sm border border-border/50"
            >
              <div className="flex gap-1 mb-4 text-yellow-500">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-current" />
                ))}
              </div>
              <p className="text-muted-foreground mb-6 italic">
                "{review.text}"
              </p>
              <div className="font-semibold text-foreground">
                - {review.name}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
