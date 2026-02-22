import { MapPin, Phone, Mail, Clock } from "lucide-react";

const ContactSection = () => (
  <section id="contact-us" className="py-16 px-6 bg-card">
    <div className="max-w-6xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-display font-bold text-primary text-center mb-12">
        Contact Us
      </h2>
      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-6">
          {[
            { icon: MapPin, title: "Address", text: "Parippally, Kollam, Kerala - 691574" },
            { icon: Phone, title: "Phone", text: "+91 474 258 1111" },
            { icon: Mail, title: "Email", text: "info@ukfcet.ac.in" },
            { icon: Clock, title: "Office Hours", text: "Mon - Sat: 9:00 AM - 5:00 PM" },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground text-sm">{title}</h4>
                <p className="text-muted-foreground text-sm">{text}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="rounded-xl overflow-hidden border border-border h-64 md:h-auto">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3944.6!2d76.66!3d8.85!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zOMKwNTEnMDAuMCJOIDc2wrAzOSczNi4wIkU!5e0!3m2!1sen!2sin!4v1"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            title="College Location"
          />
        </div>
      </div>
    </div>
  </section>
);

export default ContactSection;
