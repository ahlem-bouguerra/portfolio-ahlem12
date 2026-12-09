import { site } from "../lib/data";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative py-10 px-6 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto text-center">
        <p className="text-slate-500">© {year} {site.name}. Tous droits réservés.</p>
        <p className="mt-1 text-slate-400 text-sm">{site.role} · {site.location}</p>
      </div>
    </footer>
  );
}
