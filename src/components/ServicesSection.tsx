import { Cake, Package, Truck, Phone } from "lucide-react";
import AnimateOnScroll from "./AnimateOnScroll";

const services = [
  {
    icon: Cake,
    title: "Custom Cakes",
    desc: "Bespoke cakes for birthdays, weddings, anniversaries, and every celebration worth remembering.",
  },
  {
    icon: Package,
    title: "Pre-Order Service",
    desc: "Plan ahead and pre-order your favourites. Fresh, ready, and waiting when you arrive.",
  },
  {
    icon: Truck,
    title: "Bulk & Event Delivery",
    desc: "Home delivery available for bulk orders and events across Pune. Let us cater your special day.",
  },
  {
    icon: Phone,
    title: "Takeaway",
    desc: "Grab your favourite pastries, breads, and beverages on the go. Quick, fresh, delicious.",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="section-padding bg-background">
      <div className="max-w-6xl mx-auto">
        <AnimateOnScroll className="text-center mb-16">
          <p className="font-body text-sm tracking-[0.3em] uppercase text-accent mb-4">What We Offer</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">Our Services</h2>
          <div className="gold-divider mt-4" />
        </AnimateOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((s, i) => (
            <AnimateOnScroll key={s.title} delay={i * 0.1}>
              <div className="group flex gap-6 p-8 bg-card rounded-lg border border-border hover:border-accent/40 transition-colors duration-500">
                <div className="flex-shrink-0 w-14 h-14 rounded-full bg-secondary flex items-center justify-center group-hover:bg-accent/15 transition-colors duration-500">
                  <s.icon className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold text-foreground mb-2">{s.title}</h3>
                  <p className="font-body text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                </div>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
