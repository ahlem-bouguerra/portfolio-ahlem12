import Reveal from "./Reveal";

export default function SectionHeading({ eyebrow, title, subtitle, gradient = "from-indigo-600 to-violet-600" }) {
  return (
    <Reveal className="text-center mb-16 max-w-2xl mx-auto">
      <span className="inline-block text-sm font-semibold tracking-[0.2em] uppercase text-indigo-600 mb-3">
        {eyebrow}
      </span>
      <h2
        className={`font-display text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r ${gradient} bg-clip-text text-transparent`}
      >
        {title}
      </h2>
      {subtitle && <p className="text-lg text-slate-500">{subtitle}</p>}
    </Reveal>
  );
}
