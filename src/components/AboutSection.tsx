import AnimateOnScroll from "./AnimateOnScroll";

const AboutSection = () => {
  return (
    <section id="about" className="section-padding bg-background">
      <div className="max-w-5xl mx-auto text-center">
        <AnimateOnScroll>
          <p className="font-body text-sm tracking-[0.3em] uppercase text-accent mb-4">Our Story</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            A Passion for Perfection
          </h2>
          <div className="gold-divider mb-8" />
        </AnimateOnScroll>

        <AnimateOnScroll delay={0.15}>
          <p className="font-body text-lg md:text-xl leading-relaxed text-muted-foreground max-w-3xl mx-auto mb-8">
            Nestled in the vibrant heart of Sangamwadi, Pune, La Grange is more than just a bakery — it's a
            celebration of the art of French patisserie. Every morning, our ovens breathe life into golden
            croissants, delicate macarons, and handcrafted cakes made with the finest ingredients and an
            unwavering commitment to excellence.
          </p>
        </AnimateOnScroll>

        <AnimateOnScroll delay={0.3}>
          <p className="font-body text-lg leading-relaxed text-muted-foreground max-w-3xl mx-auto">
            Whether you're seeking the perfect birthday cake, a tray of butter croissants for Sunday brunch,
            or our signature Saffron Iced Latte on a warm afternoon — La Grange is your destination for
            unforgettable flavours and moments worth savouring.
          </p>
        </AnimateOnScroll>

        <AnimateOnScroll delay={0.4}>
          <div className="mt-12 flex items-center justify-center gap-12 flex-wrap">
            <div className="text-center">
              <p className="font-display text-4xl font-bold text-accent">4.4</p>
              <p className="font-body text-sm text-muted-foreground mt-1">★ Rating</p>
            </div>
            <div className="w-px h-12 bg-border" />
            <div className="text-center">
              <p className="font-display text-4xl font-bold text-accent">214+</p>
              <p className="font-body text-sm text-muted-foreground mt-1">Reviews</p>
            </div>
            <div className="w-px h-12 bg-border" />
            <div className="text-center">
              <p className="font-display text-4xl font-bold text-accent">₹750</p>
              <p className="font-body text-sm text-muted-foreground mt-1">For Two</p>
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
};

export default AboutSection;
