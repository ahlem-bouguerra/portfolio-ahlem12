import { useRef, useState } from "react";
import { Mail, MapPin, ArrowRight, FileText, Linkedin, ChevronDown } from "lucide-react";
import { site, heroStats } from "../lib/data";

const orbitChips = [
  { label: "React", radius: 150, duration: 22, angle: 0, scale: 1 },
  { label: "Next.js", radius: 150, duration: 22, angle: 60, scale: 0.9 },
  { label: "Node.js", radius: 150, duration: 22, angle: 120, scale: 1 },
  { label: "Express", radius: 150, duration: 22, angle: 180, scale: 0.85 },
  { label: "PostgreSQL", radius: 150, duration: 22, angle: 240, scale: 0.95 },
  { label: "Docker", radius: 150, duration: 22, angle: 300, scale: 0.85 },
];

export default function Hero() {
  const sceneRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [photoFailed, setPhotoFailed] = useState(false);

  const handleMouseMove = (e) => {
    const node = sceneRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({ x: (0.5 - py) * 16, y: (px - 0.5) * 16 });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center pt-28 pb-20 px-6"
    >
      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-[1.1fr_0.9fr] gap-16 items-center">
        {/* Left: content */}
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-emerald-500/30 bg-emerald-50 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="text-sm text-emerald-700 font-medium">{site.availability}</span>
          </div>

          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] text-slate-900">
            Bonjour, je suis
            <span className="block mt-2 bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-600 bg-clip-text text-transparent">
              {site.name}
            </span>
          </h1>

          <p className="text-xl sm:text-2xl font-semibold text-slate-700">{site.role}</p>

          <p className="text-lg text-slate-500 leading-relaxed max-w-xl">{site.tagline}</p>

          <div className="flex flex-wrap gap-4 pt-2">
            <a
              href={`mailto:${site.email}`}
              className="group px-7 py-4 rounded-xl font-semibold text-white bg-gradient-to-r from-indigo-500 to-violet-500 shadow-[0_8px_30px_rgba(99,102,241,0.35)] hover:shadow-[0_8px_40px_rgba(99,102,241,0.5)] transition-all duration-300 flex items-center gap-2 hover:-translate-y-0.5"
            >
              <Mail size={18} />
              Me contacter
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
            {site.cvUrl && (
              <a
                href={site.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-4 rounded-xl font-semibold text-slate-700 bg-white border border-slate-200 shadow-sm hover:bg-slate-50 hover:border-slate-300 transition-all duration-300 flex items-center gap-2 hover:-translate-y-0.5"
              >
                <FileText size={18} />
                Voir mon CV
              </a>
            )}
            {site.linkedinUrl && (
              <a
                href={site.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="px-4 py-4 rounded-xl text-slate-700 bg-white border border-slate-200 shadow-sm hover:text-[#0a66c2] hover:bg-slate-50 hover:border-slate-300 transition-all duration-300 flex items-center hover:-translate-y-0.5"
              >
                <Linkedin size={20} />
              </a>
            )}
          </div>

          <div className="grid grid-cols-3 gap-3 max-w-lg">
            {heroStats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl bg-white/70 border border-slate-200 px-4 py-3 backdrop-blur-sm"
              >
                <p className="font-display text-2xl font-bold text-slate-900">{stat.value}</p>
                <p className="text-xs text-slate-500 leading-snug">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-6 pt-2 text-slate-500">
            <div className="flex items-center gap-2">
              <MapPin size={18} className="text-indigo-500" />
              <span>{site.location}</span>
            </div>
          </div>
        </div>

        {/* Right: 3D scene */}
        <div
          ref={sceneRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={resetTilt}
          className="relative h-[420px] sm:h-[480px] [perspective:1200px]"
        >
          <div
            className="relative w-full h-full flex items-center justify-center [transform-style:preserve-3d] transition-transform duration-300 ease-out"
            style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
          >
            {/* Orbit rings */}
            <div className="absolute top-1/2 left-1/2 w-[340px] h-[340px] rounded-full border border-indigo-400/25 [transform:translate(-50%,-50%)_rotateX(70deg)]" />
            <div className="absolute top-1/2 left-1/2 w-[260px] h-[260px] rounded-full border border-violet-400/20 [transform:translate(-50%,-50%)_rotateX(70deg)]" />

            {/* Center: profile photo (falls back to initials) */}
            <div className="relative z-10 w-40 h-40 rounded-full p-1.5 bg-gradient-to-br from-indigo-500 to-violet-500 shadow-[0_20px_60px_rgba(99,102,241,0.45)] animate-float-slow">
              {photoFailed ? (
                <div className="w-full h-full rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center border-4 border-white">
                  <span className="font-display text-5xl font-bold text-white drop-shadow-lg">
                    {site.initials}
                  </span>
                </div>
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={site.photoUrl}
                  alt={site.name}
                  onError={() => setPhotoFailed(true)}
                  className="w-full h-full rounded-full object-cover border-4 border-white bg-white"
                />
              )}
            </div>

            {/* Orbiting tech chips */}
            {orbitChips.map((chip, i) => (
              <div
                key={chip.label}
                className="absolute top-1/2 left-1/2 w-0 h-0"
                style={{
                  "--start": `${chip.angle}deg`,
                  animation: `orbit-spin ${chip.duration}s linear infinite`,
                }}
              >
                <div style={{ transform: `translateX(${chip.radius}px)` }}>
                  <div
                    style={{
                      animation: `orbit-counter-spin ${chip.duration}s linear infinite`,
                      "--start": `${chip.angle}deg`,
                    }}
                  >
                    <div style={{ transform: `scale(${chip.scale})` }}>
                      <span className="whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium text-slate-700 bg-white/90 border border-slate-200 backdrop-blur-md shadow-md">
                        {chip.label}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <a
        href="#skills"
        aria-label="Défiler vers les compétences"
        className="hidden sm:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-1 text-slate-400 hover:text-slate-700 transition-colors animate-bounce"
      >
        <span className="text-xs uppercase tracking-widest">Découvrir</span>
        <ChevronDown size={20} />
      </a>
    </section>
  );
}
