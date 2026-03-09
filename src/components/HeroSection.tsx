import heroBg from "@/assets/hero-bakery.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt="La Grange bakery interior with artisan breads and pastries"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/60 via-foreground/40 to-foreground/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <p className="animate-slide-up font-body text-sm md:text-base tracking-[0.35em] uppercase text-cream-dark mb-6">
          Artisan Bakery & Patisserie · Pune
        </p>
        <h1 className="animate-slide-up-delay-1 font-display text-5xl md:text-7xl lg:text-8xl font-bold text-cream italic leading-tight text-shadow-hero">
          La Grange
        </h1>
        <p className="animate-slide-up-delay-2 font-display text-lg md:text-2xl text-cream-dark mt-4 font-light italic">
          Where every bite tells a story
        </p>
        <div className="animate-slide-up-delay-3 mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#signature"
            className="px-10 py-4 bg-accent text-accent-foreground font-body text-sm font-semibold tracking-widest uppercase hover:opacity-90 transition-opacity rounded-sm"
          >
            Explore Menu
          </a>
          <a
            href="#contact"
            className="px-10 py-4 border border-cream/40 text-cream font-body text-sm font-semibold tracking-widest uppercase hover:bg-cream/10 transition-colors rounded-sm"
          >
            Pre-Order
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-cream/40 rounded-full flex justify-center pt-2">
          <div className="w-1 h-3 bg-cream/60 rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
