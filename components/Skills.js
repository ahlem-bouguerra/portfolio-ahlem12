import { Braces, Server, Layers, Smartphone, Database, Globe, Settings, Bot } from "lucide-react";
import SectionHeading from "./SectionHeading";
import TiltCard from "./TiltCard";
import Reveal from "./Reveal";
import { skills } from "../lib/data";

const icons = { Braces, Server, Layers, Smartphone, Database, Globe, Settings, Bot };

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Stack technique"
          title="Compétences"
          subtitle="Les technologies que j'utilise sur mes projets, au travail comme en stage"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 [perspective:1200px]">
          {skills.map(({ category, icon, items }, idx) => {
            const Icon = icons[icon];
            return (
              <Reveal key={category} delay={idx * 60}>
                <TiltCard className="h-full rounded-2xl">
                  <div className="h-full bg-white rounded-2xl p-7 border border-slate-200 hover:border-indigo-300 transition-colors duration-500 shadow-[0_10px_30px_rgba(15,23,42,0.06)] hover:shadow-[0_15px_40px_rgba(99,102,241,0.15)]">
                    <div className="flex items-center gap-3 mb-5">
                      <div className="p-2.5 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-500 shadow-lg">
                        <Icon size={20} className="text-white" />
                      </div>
                      <h3 className="text-xl font-bold text-slate-900">{category}</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {items.map((item) => (
                        <span
                          key={item}
                          className="px-3 py-1.5 rounded-lg text-sm font-medium text-indigo-700 bg-indigo-50 border border-indigo-100 hover:bg-indigo-100 hover:border-indigo-200 transition-colors cursor-default"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
