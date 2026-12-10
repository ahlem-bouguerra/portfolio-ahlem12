import { useCallback, useMemo, useState } from "react";
import { Building2, Play, Image as ImageIcon } from "lucide-react";
import SectionHeading from "./SectionHeading";
import TiltCard from "./TiltCard";
import Reveal from "./Reveal";
import ProjectGallery, { MediaThumb } from "./ProjectGallery";
import { projects, projectFilters } from "../lib/data";

export default function Projects() {
  const [filter, setFilter] = useState("Tous");
  const [galleryProject, setGalleryProject] = useState(null);
  const closeGallery = useCallback(() => setGalleryProject(null), []);

  const filtered = useMemo(() => {
    const list = filter === "Tous" ? projects : projects.filter((p) => p.category === filter);
    // Les projets avec captures passent en premier ; sinon l'ordre de data.js est conservé.
    return [...list].sort((a, b) => (b.media?.length > 0) - (a.media?.length > 0));
  }, [filter]);

  return (
    <section id="projects" className="relative py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Réalisations"
          title="Projets"
          subtitle="La plupart tournent aujourd'hui en production. Les autres viennent de mes stages et de l'école."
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
                    {project.media?.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setGalleryProject(project)}
                        className="group/media relative block w-full aspect-video mb-5 rounded-xl overflow-hidden border border-slate-200 bg-slate-100"
                      >
                        <MediaThumb
                          item={project.media[0]}
                          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover/media:scale-[1.03]"
                        />
                        <span className="absolute inset-0 bg-gradient-to-t from-slate-900/50 via-transparent to-transparent" />
                        <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-900 bg-white/95 shadow-md group-hover/media:bg-white">
                          {project.media.some((m) => m.type === "video") ? (
                            <>
                              <Play size={13} className="fill-slate-900" />
                              Voir la démo
                            </>
                          ) : (
                            <>
                              <ImageIcon size={13} />
                              {project.media.length > 1
                                ? `Voir les ${project.media.length} captures`
                                : "Agrandir la capture"}
                            </>
                          )}
                        </span>
                      </button>
                    )}

                    <div className="flex items-start justify-between gap-3 mb-3">
                      <h3 className="text-xl font-bold text-slate-900 leading-snug">{project.name}</h3>
                      {project.status === "production" && (
                        <span className="shrink-0 flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                          En production
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2 text-sm text-slate-400 mb-4">
                      <Building2 size={14} />
                      <span>{project.company}</span>
                      {project.period && (
                        <>
                          <span className="text-slate-300">•</span>
                          <span>{project.period}</span>
                        </>
                      )}
                    </div>

                    <p className={`text-slate-600 leading-relaxed ${project.highlights ? "mb-3" : "mb-6"}`}>
                      {project.description}
                    </p>

                    {project.highlights && (
                      <ul className="mb-6 space-y-1.5">
                        {project.highlights.map((item) => (
                          <li key={item} className="flex gap-2.5 text-sm text-slate-600 leading-relaxed">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    )}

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

      {galleryProject && <ProjectGallery project={galleryProject} onClose={closeGallery} />}
    </section>
  );
}
