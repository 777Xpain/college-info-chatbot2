import { useState } from "react";
import { Menu, X, GraduationCap } from "lucide-react";

const navItems = [
  "HOME",
  "ABOUT US",
  "ACADEMICS",
  "ADMISSIONS",
  "DEPARTMENTS",
  "FACILITIES",
  "CONTACT US",
];

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="w-full">
      {/* Top bar */}
      <div className="bg-card py-4 px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center">
            <GraduationCap className="w-8 h-8 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-display font-bold text-primary leading-tight">
              UKF COLLEGE
            </h1>
            <p className="text-xs md:text-sm text-muted-foreground font-medium tracking-wide">
              OF ENGINEERING & TECHNOLOGY — Parippally, Kollam
            </p>
            <p className="text-[10px] text-muted-foreground">
              An Autonomous Institution | Approved by UGC & AICTE
            </p>
          </div>
        </div>
        <div className="flex gap-2 flex-wrap justify-center">
          <a href="#" className="px-4 py-1.5 rounded bg-primary text-primary-foreground text-xs font-semibold hover:opacity-90 transition">
            View Brochure
          </a>
          <a href="#" className="px-4 py-1.5 rounded bg-secondary text-secondary-foreground text-xs font-semibold hover:opacity-90 transition">
            Campus Life
          </a>
          <a href="#" className="px-4 py-1.5 rounded bg-accent text-accent-foreground text-xs font-semibold hover:opacity-90 transition">
            Education 4.0
          </a>
        </div>
      </div>

      {/* Nav bar */}
      <nav className="nav-gradient px-6 py-0">
        <div className="hidden md:flex items-center justify-center gap-1">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
              className="px-4 py-3 text-nav-foreground text-sm font-semibold tracking-wide hover:bg-primary/20 transition-colors"
            >
              {item}
            </a>
          ))}
        </div>
        <div className="md:hidden flex items-center justify-between py-3">
          <span className="text-nav-foreground font-semibold text-sm">Menu</span>
          <button onClick={() => setMobileOpen(!mobileOpen)} className="text-nav-foreground">
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
        {mobileOpen && (
          <div className="md:hidden flex flex-col pb-3">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
                className="px-4 py-2 text-nav-foreground text-sm font-medium hover:bg-primary/20"
                onClick={() => setMobileOpen(false)}
              >
                {item}
              </a>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
