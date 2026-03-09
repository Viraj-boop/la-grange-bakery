import AnimateOnScroll from "./AnimateOnScroll";

const ContactSection = () => {
  return (
    <section id="contact" className="relative section-padding bg-foreground overflow-hidden">
      {/* Subtle pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, hsl(var(--primary-foreground)) 1px, transparent 0)",
          backgroundSize: "40px 40px"
        }} />
      </div>

      <div className="relative max-w-4xl mx-auto text-center">
        <AnimateOnScroll>
          <p className="font-body text-sm tracking-[0.3em] uppercase text-gold mb-4">Ready to Indulge?</p>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-primary-foreground mb-6">
            Order Your Favourites
          </h2>
          <p className="font-body text-lg text-primary-foreground/70 max-w-2xl mx-auto mb-10">
            Whether it's a custom cake for a milestone celebration or a box of fresh croissants for
            tomorrow's breakfast — we're here to make it happen.
          </p>
        </AnimateOnScroll>

        <AnimateOnScroll delay={0.15}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+919999999999"
              className="px-10 py-4 bg-accent text-accent-foreground font-body text-sm font-semibold tracking-widest uppercase hover:opacity-90 transition-opacity rounded-sm"
            >
              Call to Pre-Order
            </a>
            <a
              href="#visit"
              className="px-10 py-4 border border-primary-foreground/30 text-primary-foreground font-body text-sm font-semibold tracking-widest uppercase hover:bg-primary-foreground/10 transition-colors rounded-sm"
            >
              Visit the Store
            </a>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
};

export default ContactSection;
