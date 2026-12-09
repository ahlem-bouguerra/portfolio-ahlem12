import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { experiences } from "../lib/data";

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 px-6 bg-slate-100/60">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          eyebrow="Parcours"
          title="Expérience professionnelle"
          subtitle="Mon poste actuel, et les stages qui m'y ont menée"
          gradient="from-cyan-600 to-indigo-600"
        />

        <div className="relative">
          <div className="absolute left-6 sm:left-8 top-2 bottom-2 w-px bg-gradient-to-b from-indigo-400/60 via-violet-300/40 to-transparent" />

          <div className="space-y-10">
            {experiences.map((exp, index) => (
              <Reveal key={index} delay={index * 80} className="relative pl-16 sm:pl-20">
                <div className="absolute left-6 sm:left-8 top-2 -translate-x-1/2 w-4 h-4 rounded-full bg-gradient-to-br from-indigo-400 to-violet-500 ring-4 ring-[#eef0f7] shadow-[0_0_16px_rgba(99,102,241,0.45)]">
                  {exp.current && (
                    <span className="absolute inset-0 rounded-full bg-indigo-400 animate-ping opacity-60" />
                  )}
                </div>

                <div className="group bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 hover:border-indigo-300 transition-all duration-500 shadow-[0_10px_30px_rgba(15,23,42,0.05)] hover:shadow-[0_15px_40px_rgba(99,102,241,0.12)]">
                  <div className="flex items-start gap-5">
                    <div className="text-4xl sm:text-5xl group-hover:scale-110 transition-transform duration-300">
                      {exp.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                        <div>
                          <h3 className="text-xl sm:text-2xl font-bold text-slate-900">{exp.title}</h3>
                          <p className="text-lg text-indigo-600 font-semibold">{exp.company}</p>
                        </div>
                        <div className="sm:text-right shrink-0">
                          <p className="text-violet-600 font-medium text-sm">{exp.period}</p>
                          <p className="text-slate-400 text-sm">{exp.location}</p>
                        </div>
                      </div>
                      <p className={`text-slate-600 leading-relaxed ${exp.highlights ? "mb-3" : "mb-5"}`}>
                        {exp.description}
                      </p>
                      {exp.highlights && (
                        <ul className="mb-5 space-y-1.5">
                          {exp.highlights.map((item) => (
                            <li key={item} className="flex gap-2.5 text-slate-600 leading-relaxed">
                              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      )}
                      <div className="flex flex-wrap gap-2">
                        {exp.tech.map((t) => (
                          <span
                            key={t}
                            className="px-3 py-1 rounded-lg text-xs font-medium text-cyan-700 bg-cyan-50 border border-cyan-100"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
