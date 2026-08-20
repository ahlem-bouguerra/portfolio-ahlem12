import { useEffect, useState } from "react";

export default function Background() {
  const [pos, setPos] = useState({ x: -400, y: -400 });

  useEffect(() => {
    const handleMove = (e) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-[#f6f7fb]">
      {/* Blueprint grid */}
      <div
        className="absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(79,70,229,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(79,70,229,0.07) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage: "radial-gradient(ellipse 80% 60% at 50% 20%, black, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse 80% 60% at 50% 20%, black, transparent 75%)",
        }}
      />

      {/* Cursor spotlight */}
      <div
        className="absolute w-[600px] h-[600px] rounded-full opacity-[0.35] blur-3xl transition-transform duration-300 ease-out"
        style={{
          background: "radial-gradient(circle, #a5b4fc, transparent 70%)",
          transform: `translate(${pos.x - 300}px, ${pos.y - 300}px)`,
        }}
      />

      {/* Static ambient blobs */}
      <div className="absolute -top-32 -right-32 w-[32rem] h-[32rem] bg-violet-300/40 rounded-full blur-[110px] animate-float-slow" />
      <div className="absolute -bottom-32 -left-32 w-[32rem] h-[32rem] bg-cyan-300/40 rounded-full blur-[110px] animate-float-slower" />
      <div className="absolute top-1/3 left-1/2 w-[26rem] h-[26rem] bg-amber-200/30 rounded-full blur-[100px] animate-float-slow" />

      {/* Vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#f6f7fb]" />
    </div>
  );
}
