import { Mail, Phone, Rocket, ArrowRight, Github, Linkedin, FileText } from "lucide-react";
import Reveal from "./Reveal";
import TiltCard from "./TiltCard";
import { site, languages } from "../lib/data";

export default function Contact() {
  return (
    <section id="contact" className="relative py-24 px-6">
      <div className="max-w-4xl mx-auto text-center [perspective:1200px]">
        <Reveal>
          <TiltCard maxTilt={4} className="rounded-3xl">
            <div className="bg-gradient-to-br from-indigo-50 to-violet-50 rounded-3xl p-10 sm:p-14 border border-slate-200 shadow-[0_20px_60px_rgba(99,102,241,0.12)]">
              <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center shadow-lg animate-float-slow">
                <Rocket className="w-8 h-8 text-white" />
              </div>
              <h2 className="font-display text-4xl sm:text-5xl font-bold text-slate-900 mb-5">
                Parlons-en
              </h2>
              <p className="text-lg text-slate-600 mb-10 leading-relaxed max-w-xl mx-auto">
                Vous cherchez quelqu'un pour construire ou faire évoluer une application web ? Je suis
                ouverte à de nouvelles opportunités Full Stack. Écrivez-moi par e-mail ou sur LinkedIn,
                ou appelez-moi directement.
              </p>

              <div className="flex flex-wrap justify-center gap-4 mb-10">
                <a
                  href={`mailto:${site.email}`}
                  className="group px-8 py-4 rounded-xl font-semibold text-white bg-gradient-to-r from-indigo-500 to-violet-500 shadow-[0_8px_30px_rgba(99,102,241,0.35)] hover:shadow-[0_8px_40px_rgba(99,102,241,0.5)] transition-all duration-300 flex items-center gap-2 hover:-translate-y-0.5"
                >
                  <Mail size={20} />
                  {site.email}
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </a>
                <a
                  href={site.phoneHref}
                  className="px-8 py-4 rounded-xl font-semibold text-slate-700 bg-white border border-slate-200 shadow-sm hover:bg-slate-50 hover:border-slate-300 transition-all duration-300 flex items-center gap-2 hover:-translate-y-0.5"
                >
                  <Phone size={20} />
                  {site.phoneDisplay}
                </a>
                {site.cvUrl && (
                  <a
                    href={site.cvUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-8 py-4 rounded-xl font-semibold text-slate-700 bg-white border border-slate-200 shadow-sm hover:bg-slate-50 hover:border-slate-300 transition-all duration-300 flex items-center gap-2 hover:-translate-y-0.5"
                  >
                    <FileText size={20} />
                    Mon CV (PDF)
                  </a>
                )}
              </div>

              {(site.githubUrl || site.linkedinUrl) && (
                <div className="flex justify-center gap-3 mb-10">
                  {site.githubUrl && (
                    <a
                      href={site.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="p-3 rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-all"
                      aria-label="GitHub"
                    >
                      <Github size={20} />
                    </a>
                  )}
                  {site.linkedinUrl && (
                    <a
                      href={site.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="p-3 rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-all"
                      aria-label="LinkedIn"
                    >
                      <Linkedin size={20} />
                    </a>
                  )}
                </div>
              )}

              <div className="pt-8 border-t border-slate-200">
                <p className="text-slate-600">
                  <span className="font-semibold text-violet-600">Langues :</span>{" "}
                  {languages.map((l) => `${l.name} (${l.level.toLowerCase()})`).join(" • ")}
                </p>
              </div>
            </div>
          </TiltCard>
        </Reveal>
      </div>
    </section>
  );
}
