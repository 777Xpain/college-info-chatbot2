import { Cpu, Zap, Cog, Building2, Monitor, Database, Wifi, FlaskConical } from "lucide-react";

const departments = [
  { icon: Cpu, name: "Computer Science & Engineering" },
  { icon: Zap, name: "Electrical & Electronics Engineering" },
  { icon: Cog, name: "Mechanical Engineering" },
  { icon: Building2, name: "Civil Engineering" },
  { icon: Monitor, name: "Electronics & Communication" },
  { icon: Database, name: "Information Technology" },
  { icon: Wifi, name: "Artificial Intelligence & Data Science" },
  { icon: FlaskConical, name: "Applied Sciences" },
];

const DepartmentsSection = () => (
  <section id="departments" className="py-16 px-6 bg-background">
    <div className="max-w-6xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-display font-bold text-primary text-center mb-12">
        Our Departments
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {departments.map(({ icon: Icon, name }) => (
          <div
            key={name}
            className="group p-6 rounded-xl bg-card border border-border hover:border-primary/40 hover:shadow-xl transition-all cursor-pointer"
          >
            <Icon className="w-10 h-10 text-secondary mb-4 group-hover:text-primary transition-colors" />
            <h3 className="text-sm font-semibold text-foreground leading-snug">{name}</h3>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default DepartmentsSection;
