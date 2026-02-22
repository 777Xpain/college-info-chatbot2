import { CheckCircle } from "lucide-react";

const steps = [
  "Visit the official website and register online",
  "Fill out the application form with required details",
  "Upload necessary documents (Mark sheets, ID proof, etc.)",
  "Pay the application fee online",
  "Attend the entrance exam / counselling process",
  "Receive your admission confirmation letter",
];

const AdmissionsSection = () => (
  <section id="admissions" className="py-16 px-6 hero-gradient">
    <div className="max-w-4xl mx-auto text-center">
      <h2 className="text-3xl md:text-4xl font-display font-bold text-primary-foreground mb-4">
        Admissions Open 2025-26
      </h2>
      <p className="text-primary-foreground/80 mb-10 text-lg">
        Join a community of innovators. Follow these simple steps to apply.
      </p>
      <div className="grid gap-4 text-left max-w-lg mx-auto">
        {steps.map((step, i) => (
          <div key={i} className="flex items-start gap-3 bg-card/10 backdrop-blur-sm rounded-lg p-4 border border-primary-foreground/10">
            <CheckCircle className="w-5 h-5 text-accent mt-0.5 shrink-0" />
            <span className="text-primary-foreground text-sm font-medium">{step}</span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default AdmissionsSection;
