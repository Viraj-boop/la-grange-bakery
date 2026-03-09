import { MapPin, Navigation } from "lucide-react";
import AnimateOnScroll from "./AnimateOnScroll";

const VisitSection = () => {
  return (
    <section id="visit" className="section-padding bg-background">
      <div className="max-w-6xl mx-auto">
        <AnimateOnScroll className="text-center mb-16">
          <p className="font-body text-sm tracking-[0.3em] uppercase text-accent mb-4">Find Us</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">Visit La Grange</h2>
          <div className="gold-divider mt-4" />
        </AnimateOnScroll>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <AnimateOnScroll>
            <div className="space-y-6">
              <div className="flex gap-4">
                <MapPin className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-display text-lg font-semibold text-foreground mb-1">Address</h3>
                  <p className="font-body text-sm text-muted-foreground leading-relaxed">
                    Shop 13, Century Arcade, Vrindavan Park Society,<br />
                    Narangi Baug Road (Off Boat Club Road),<br />
                    Sangamwadi, Pune – 411001, Maharashtra
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <Navigation className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-display text-lg font-semibold text-foreground mb-1">Area</h3>
                  <p className="font-body text-sm text-muted-foreground">
                    Sangamwadi, Pune
                  </p>
                </div>
              </div>

              <a
                href="https://maps.google.com/?q=La+Grange+Bakery+Sangamwadi+Pune"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-3 bg-accent text-accent-foreground font-body text-sm font-semibold tracking-wider uppercase rounded-sm hover:opacity-90 transition-opacity mt-4"
              >
                <Navigation className="w-4 h-4" />
                Get Directions
              </a>
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll delay={0.15}>
            <div className="rounded-lg overflow-hidden shadow-lg border border-border aspect-[4/3]">
              <iframe
                title="La Grange location map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.0!2d73.892!3d18.537!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sSangamwadi%2C+Pune!5e0!3m2!1sen!2sin!4v1700000000000"
                className="w-full h-full"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
};

export default VisitSection;
