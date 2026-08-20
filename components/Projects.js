import { useMemo, useState } from "react";
import { Star, Building2 } from "lucide-react";
import SectionHeading from "./SectionHeading";
import TiltCard from "./TiltCard";
import Reveal from "./Reveal";
import { projects, projectFilters } from "../lib/data";

export default function Projects() {
  const [filter, setFilter] = useState("Tous");

  const filtered = useMemo(
    () => (filter === "Tous" ? projects : projects.filter((p) => p.category === filter)),
    [filter]
  );

  return (
    <section id="projects" className="relative py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Réalisations"
          title="Projets"
          subtitle="Une sélection de projets menés en stage, en formation et en hackathon"
          gradient="from-emerald-600 to-cyan-600"
        />

        <Reveal className="flex flex-wrap justify-center gap-2 mb-12">
          {projectFilters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-full text-sm font-medium border transition-all duration-300 ${
                filter === f
                  ? "bg-gradient-to-r from-indigo-500 to-violet-500 text-white border-transparent shadow-lg shadow-indigo-500/30"
                  : "text-slate-600 border-slate-200 bg-white hover:text-slate-900 hover:border-slate-300"
              }`}
            >
              {f}
            </button>
          ))}
        </Reveal>

        <div className="grid md:grid-cols-2 gap-6 [perspective:1200px]">
          {filtered.map((project, index) => (
            <Reveal key={project.name} delay={(index % 4) * 70}>
              <TiltCard maxTilt={6} className="h-full rounded-2xl">
                <div className="relative h-full bg-white rounded-2xl p-7 border border-slate-200 hover:border-emerald-300 transition-colors duration-500 overflow-hidden shadow-[0_10px_30px_rgba(15,23,42,0.06)] hover:shadow-[0_15px_40px_rgba(16,185,129,0.15)]">
                  <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-emerald-100 to-cyan-100 rounded-bl-[4rem]" />

                  <div className="relative">
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <h3 className="text-xl font-bold text-slate-900 leading-snug">{project.name}</h3>
                      {project.featured && (
                        <span className="shrink-0 flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200">
                          <Star size={12} className="fill-amber-500 text-amber-500" />
                          Phare
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2 text-sm text-slate-400 mb-4">
                      <Building2 size={14} />
                      <span>{project.company}</span>
                      <span className="text-slate-300">•</span>
                      <span>{project.period}</span>
                    </div>

                    <p className="text-slate-600 leading-relaxed mb-6">{project.description}</p>

                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 rounded-lg text-xs font-medium text-slate-600 bg-slate-50 border border-slate-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
