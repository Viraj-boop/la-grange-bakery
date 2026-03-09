const Footer = () => {
  return (
    <footer className="bg-foreground border-t border-primary-foreground/10 px-6 md:px-12 py-12">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <h3 className="font-display text-2xl font-bold text-primary-foreground mb-3">La Grange</h3>
            <p className="font-body text-sm text-primary-foreground/50 leading-relaxed">
              Artisan Bakery & Patisserie<br />
              Sangamwadi, Pune
            </p>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold text-primary-foreground tracking-wider uppercase mb-4">
              Quick Links
            </h4>
            <div className="flex flex-col gap-2">
              {["About", "Signature", "Services", "Reviews", "Visit Us", "Hours"].map((l) => (
                <a
                  key={l}
                  href={`#${l.toLowerCase().replace(" ", "")}`}
                  className="font-body text-sm text-primary-foreground/50 hover:text-accent transition-colors"
                >
                  {l}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold text-primary-foreground tracking-wider uppercase mb-4">
              Address
            </h4>
            <p className="font-body text-sm text-primary-foreground/50 leading-relaxed">
              Shop 13, Century Arcade,<br />
              Vrindavan Park Society,<br />
              Narangi Baug Road (Off Boat Club Road),<br />
              Sangamwadi, Pune – 411001
            </p>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-primary-foreground/10 text-center">
          <p className="font-body text-xs text-primary-foreground/30 tracking-wider">
            © {new Date().getFullYear()} La Grange Bakery & Patisserie. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
