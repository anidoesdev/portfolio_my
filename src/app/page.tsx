import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Achievements from "@/components/Achievements";
import Projects from "@/components/Projects";
import Contributions from "@/components/Contributions";
import Contact from "@/components/Contact";
import { PROFILES, SITE_NAME, SITE_URL, jsonLd } from "@/lib/site";

/* Tells search engines who this site is about, and ties it to the
   same person's GitHub, LinkedIn and X so name searches resolve here. */
const PERSON = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: SITE_NAME,
  url: SITE_URL,
  jobTitle: "Full-stack AI Engineer",
  description:
    "Full-stack AI engineer building AI agents, evals, RAG systems and full-stack products.",
  sameAs: PROFILES,
  knowsAbout: ["AI agents", "LLM evaluation", "Retrieval-augmented generation", "Full-stack development", "SaaS"],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(PERSON)} />
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Experience />
        <Skills />
        <Achievements />
        <Contributions />
        <Contact />
      </main>
    </>
  );
}
