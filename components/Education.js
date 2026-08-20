import { GraduationCap, Award, Globe } from "lucide-react";
import SectionHeading from "./SectionHeading";
import TiltCard from "./TiltCard";
import Reveal from "./Reveal";
import { education, formations, languages } from "../lib/data";

export default function Education() {
  return (
    <section id="education" className="relative py-24 px-6 bg-slate-100/60">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Académique"
          title="Formation & Langues"
          subtitle="Mon parcours d'études et mes formations complémentaires"
          gradient="from-orange-600 to-amber-600"
        />

        <div className="grid md:grid-cols-2 gap-6 mb-8 [perspective:1200px]">
          {education.map((edu, index) => (
            <Reveal key={index} delay={index * 80}>
              <TiltCard className="h-full rounded-2xl">
                <div className="h-full bg-white rounded-2xl p-7 border border-slate-200 hover:border-orange-300 transition-colors duration-500 shadow-[0_10px_30px_rgba(15,23,42,0.06)] hover:shadow-[0_15px_40px_rgba(249,115,22,0.12)]">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="p-3 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 shadow-lg shrink-0">
                      <GraduationCap size={22} className="text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xl font-bold text-slate-900 mb-1">{edu.degree}</h4>
                      {edu.specialization && (
                        <p className="text-orange-600 font-medium text-sm mb-1">{edu.specialization}</p>
                      )}
                      <p className="text-slate-500">{edu.school}</p>
                    </div>
                  </div>
                  <div className="flex justify-between items-center mt-4 pt-4 border-t border-slate-100">
                    <span className="text-violet-600 font-medium text-sm">{edu.period}</span>
                    <span className="px-3 py-1 rounded-full text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200">
                      {edu.mention}
                    </span>
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>

        <div className="grid lg:grid-cols-[1.4fr_1fr] gap-6">
          <Reveal>
            <div className="h-full bg-white rounded-2xl p-7 sm:p-8 border border-slate-200 shadow-[0_10px_30px_rgba(15,23,42,0.05)]">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-500 shadow-lg">
                  <Award size={20} className="text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Formations complémentaires</h3>
              </div>
              <div className="grid sm:grid-cols-1 gap-3">
                {formations.map((f, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100 hover:bg-indigo-50/60 hover:border-indigo-200 transition-all group"
                  >
                    <span className="text-2xl group-hover:scale-110 transition-transform">{f.icon}</span>
                    <p className="text-slate-600 leading-relaxed">{f.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="h-full bg-white rounded-2xl p-7 sm:p-8 border border-slate-200 shadow-[0_10px_30px_rgba(15,23,42,0.05)]">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 rounded-xl bg-gradient-to-br from-cyan-500 to-indigo-500 shadow-lg">
                  <Globe size={20} className="text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Langues</h3>
              </div>
              <div className="space-y-5">
                {languages.map((lang) => (
                  <div key={lang.name}>
                    <div className="flex justify-between mb-2 text-sm">
                      <span className="font-medium text-slate-800">{lang.name}</span>
                      <span className="text-slate-400">{lang.level}</span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-indigo-500"
                        style={{ width: `${lang.value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
