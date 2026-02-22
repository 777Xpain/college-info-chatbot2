import { Award, BookOpen, Users, Building } from "lucide-react";

const stats = [
  { icon: Users, label: "Students", value: "3000+" },
  { icon: BookOpen, label: "Programs", value: "15+" },
  { icon: Award, label: "Awards", value: "20+" },
  { icon: Building, label: "Departments", value: "8" },
];

const AboutSection = () => (
  <section id="about-us" className="py-16 px-6 bg-card">
    <div className="max-w-6xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-display font-bold text-primary text-center mb-4">
        About Our College
      </h2>
      <p className="text-muted-foreground text-center max-w-3xl mx-auto mb-12 leading-relaxed">
        UKF College of Engineering & Technology is an autonomous institution established with the vision 
        of providing world-class technical education. Affiliated to APJ Abdul Kalam Technological University 
        and approved by AICTE, our institution has been a beacon of excellence in engineering education.
      </p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {stats.map(({ icon: Icon, label, value }) => (
          <div key={label} className="flex flex-col items-center p-6 rounded-xl bg-background border border-border hover:shadow-lg transition-shadow">
            <Icon className="w-10 h-10 text-secondary mb-3" />
            <span className="text-3xl font-bold text-primary">{value}</span>
            <span className="text-sm text-muted-foreground font-medium">{label}</span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default AboutSection;
