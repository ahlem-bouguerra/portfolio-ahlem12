import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { site } from "../lib/data";

const sections = [
  { id: "about", label: "À propos" },
  { id: "skills", label: "Compétences" },
  { id: "experience", label: "Expérience" },
  { id: "projects", label: "Projets" },
  { id: "education", label: "Formation" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [active, setActive] = useState("about");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const goTo = (id) => {
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/80 backdrop-blur-xl border-b border-slate-200 shadow-[0_10px_30px_rgba(15,23,42,0.06)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center h-20">
          <button
            onClick={() => goTo("about")}
            className="flex items-center gap-3 group"
          >
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center text-white font-display font-bold shadow-lg group-hover:scale-105 transition-transform">
              {site.initials}
            </div>
            <span className="font-display text-lg font-bold text-slate-900 hidden sm:inline">
              {site.name}
            </span>
          </button>

          <div className="hidden md:flex items-center gap-1">
            {sections.map(({ id, label }) => (
              <button
                key={id}
                onClick={() => goTo(id)}
                className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  active === id ? "text-slate-900" : "text-slate-500 hover:text-slate-900"
                }`}
              >
                {active === id && (
                  <span className="absolute inset-0 rounded-lg bg-slate-900/5 border border-slate-900/10" />
                )}
                <span className="relative">{label}</span>
              </button>
            ))}
          </div>

          <button
            className="md:hidden p-2 rounded-lg bg-slate-900/5 border border-slate-900/10 text-slate-700"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-xl border-t border-slate-200">
          <div className="px-4 py-3 space-y-1">
            {sections.map(({ id, label }) => (
              <button
                key={id}
                onClick={() => goTo(id)}
                className={`block w-full text-left px-4 py-3 rounded-lg transition-colors ${
                  active === id ? "bg-slate-900/5 text-slate-900" : "text-slate-500 hover:bg-slate-900/5 hover:text-slate-900"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
