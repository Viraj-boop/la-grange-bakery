import AnimateOnScroll from "./AnimateOnScroll";
import croissantsImg from "@/assets/croissants.jpg";
import macaronsImg from "@/assets/macarons.jpg";
import cakeImg from "@/assets/cake.jpg";
import saffronLatteImg from "@/assets/saffron-latte.jpg";
import pastriesImg from "@/assets/pastries.jpg";

const items = [
  {
    name: "Butter Croissants",
    desc: "Golden, flaky, and irresistibly buttery — our signature start to the day.",
    img: croissantsImg,
    tag: "Bestseller",
  },
  {
    name: "Macarons",
    desc: "Delicate, colourful, and perfectly balanced with exquisite fillings.",
    img: macaronsImg,
    tag: "Signature",
  },
  {
    name: "Celebration Cakes",
    desc: "Handcrafted cakes for every occasion — birthdays, weddings & more.",
    img: cakeImg,
    tag: "Custom Orders",
  },
  {
    name: "Saffron Iced Latte",
    desc: "A luxurious blend of saffron, milk, and ice — uniquely La Grange.",
    img: saffronLatteImg,
    tag: "Fan Favourite",
  },
  {
    name: "Pastries & Tarts",
    desc: "Éclairs, fruit tarts, and cream puffs crafted with precision.",
    img: pastriesImg,
    tag: "Fresh Daily",
  },
];

const SignatureSection = () => {
  return (
    <section id="signature" className="section-padding bg-secondary">
      <div className="max-w-7xl mx-auto">
        <AnimateOnScroll className="text-center mb-16">
          <p className="font-body text-sm tracking-[0.3em] uppercase text-accent mb-4">Our Creations</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
            Signature & Popular Items
          </h2>
          <div className="gold-divider mt-4" />
        </AnimateOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item, i) => (
            <AnimateOnScroll key={item.name} delay={i * 0.1} className={i === 4 ? "md:col-span-2 lg:col-span-1" : ""}>
              <div className="group bg-card rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-500">
                <div className="relative overflow-hidden aspect-[4/3]">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                  <span className="absolute top-4 left-4 bg-accent text-accent-foreground text-xs font-body font-semibold tracking-wider uppercase px-3 py-1 rounded-sm">
                    {item.tag}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-semibold text-foreground mb-2">{item.name}</h3>
                  <p className="font-body text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SignatureSection;
