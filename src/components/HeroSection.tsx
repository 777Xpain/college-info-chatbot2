import heroImage from "@/assets/hero-campus.jpg";

const HeroSection = () => (
  <section id="home" className="relative h-[500px] md:h-[600px] overflow-hidden">
    <img
      src={heroImage}
      alt="UKF College Campus"
      className="w-full h-full object-cover"
      loading="lazy"
    />
    <div className="absolute inset-0 hero-gradient opacity-60" />
    <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
      <h2 className="text-4xl md:text-6xl font-display font-bold text-primary-foreground mb-4 drop-shadow-lg">
        Shaping Tomorrow's Leaders
      </h2>
      <p className="text-lg md:text-xl text-primary-foreground/90 max-w-2xl mb-6 drop-shadow">
        NAAC Accredited | NBA Approved Programs | 25+ Years of Academic Excellence
      </p>
      <div className="flex gap-3">
        <a href="#admissions" className="px-6 py-3 rounded-lg bg-accent text-accent-foreground font-semibold hover:opacity-90 transition shadow-lg">
          Apply Now
        </a>
        <a href="#about-us" className="px-6 py-3 rounded-lg bg-card/20 text-primary-foreground font-semibold border border-primary-foreground/30 hover:bg-card/30 transition backdrop-blur-sm">
          Learn More
        </a>
      </div>
    </div>
  </section>
);

export default HeroSection;
