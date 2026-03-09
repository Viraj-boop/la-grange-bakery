import { Star } from "lucide-react";
import AnimateOnScroll from "./AnimateOnScroll";

const testimonials = [
  {
    name: "Priya M.",
    text: "The croissants are absolutely divine — crispy, buttery, and perfectly layered. Best bakery in Pune!",
    rating: 5,
  },
  {
    name: "Rohit S.",
    text: "Ordered a custom cake for my wife's birthday and it exceeded all expectations. Beautiful and delicious!",
    rating: 5,
  },
  {
    name: "Anjali K.",
    text: "The saffron iced latte is a must-try. Unique, refreshing, and pairs perfectly with their macarons.",
    rating: 4,
  },
];

const ReviewsSection = () => {
  return (
    <section id="reviews" className="section-padding bg-secondary">
      <div className="max-w-6xl mx-auto">
        <AnimateOnScroll className="text-center mb-16">
          <p className="font-body text-sm tracking-[0.3em] uppercase text-accent mb-4">What People Say</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
            Customer Reviews
          </h2>
          <div className="gold-divider mt-4 mb-6" />
          <div className="flex items-center justify-center gap-2 mt-6">
            {[1, 2, 3, 4].map((s) => (
              <Star key={s} className="w-6 h-6 fill-accent text-accent" />
            ))}
            <Star className="w-6 h-6 text-accent fill-accent/40" />
            <span className="ml-2 font-display text-2xl font-bold text-foreground">4.4</span>
            <span className="font-body text-sm text-muted-foreground ml-1">/ 5 from ~214 ratings</span>
          </div>
        </AnimateOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <AnimateOnScroll key={t.name} delay={i * 0.12}>
              <div className="bg-card p-8 rounded-lg border border-border">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-accent text-accent" />
                  ))}
                </div>
                <p className="font-body text-sm text-muted-foreground leading-relaxed italic mb-6">
                  "{t.text}"
                </p>
                <p className="font-display text-sm font-semibold text-foreground">— {t.name}</p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
