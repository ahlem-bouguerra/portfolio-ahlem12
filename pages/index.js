import Head from "next/head";
import Background from "../components/Background";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Skills from "../components/Skills";
import Experience from "../components/Experience";
import Projects from "../components/Projects";
import Education from "../components/Education";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import { site } from "../lib/data";

export default function Portfolio() {
  return (
    <>
      <Head>
        <title>{`${site.name} — ${site.role}`}</title>
        <meta name="description" content={site.metaDescription} />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="fr_FR" />
        <meta property="og:title" content={`${site.name} — ${site.role}`} />
        <meta property="og:description" content={site.metaDescription} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="relative min-h-screen overflow-x-hidden text-slate-700">
        <Background />
        <Navbar />
        <main>
          <Hero />
          <Skills />
          <Experience />
          <Projects />
          <Education />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
