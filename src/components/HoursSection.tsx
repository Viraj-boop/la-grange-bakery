import { Clock } from "lucide-react";
import AnimateOnScroll from "./AnimateOnScroll";

const hours = [
  { day: "Monday", time: "11:30 AM – 9:30 PM" },
  { day: "Tuesday", time: "11:30 AM – 9:30 PM" },
  { day: "Wednesday", time: "11:30 AM – 9:30 PM" },
  { day: "Thursday", time: "Closed", closed: true },
  { day: "Friday", time: "11:30 AM – 9:30 PM" },
  { day: "Saturday", time: "11:30 AM – 9:30 PM" },
  { day: "Sunday", time: "11:30 AM – 9:30 PM" },
];

const HoursSection = () => {
  return (
    <section id="hours" className="section-padding bg-secondary">
      <div className="max-w-2xl mx-auto">
        <AnimateOnScroll className="text-center mb-12">
          <p className="font-body text-sm tracking-[0.3em] uppercase text-accent mb-4">Plan Your Visit</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">Opening Hours</h2>
          <div className="gold-divider mt-4" />
        </AnimateOnScroll>

        <AnimateOnScroll delay={0.15}>
          <div className="bg-card rounded-lg border border-border p-8 md:p-12">
            <div className="flex items-center justify-center gap-3 mb-8">
              <Clock className="w-5 h-5 text-accent" />
              <p className="font-body text-sm tracking-widest uppercase text-muted-foreground">Weekly Schedule</p>
            </div>

            <div className="space-y-4">
              {hours.map((h) => (
                <div
                  key={h.day}
                  className={`flex justify-between items-center py-3 border-b border-border last:border-b-0 ${
                    h.closed ? "opacity-50" : ""
                  }`}
                >
                  <span className="font-display text-base font-medium text-foreground">{h.day}</span>
                  <span
                    className={`font-body text-sm tracking-wide ${
                      h.closed ? "text-destructive font-semibold" : "text-muted-foreground"
                    }`}
                  >
                    {h.time}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
};

export default HoursSection;
