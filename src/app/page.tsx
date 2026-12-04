import { About } from "@/components/About";
import { BackToTop } from "@/components/BackToTop";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { site } from "@/data/site";
import { siteUrl } from "@/lib/site-url";

// Informations structurées pour Google (schema.org « Person ») : qui est derrière le site,
// son métier et ses profils. Aide Google à relier le site à vos profils GitHub et LinkedIn.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Axel Touret",
  alternateName: site.initials,
  jobTitle: site.role,
  description: site.metaDescription,
  url: siteUrl,
  email: site.socials.email ? `mailto:${site.socials.email}` : undefined,
  sameAs: [site.socials.github, site.socials.linkedin].filter(Boolean),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        // Les « < » sont échappés pour qu'aucun texte ne puisse fermer la balise <script>
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
      />
      <Navbar />
      {/* overflow-x-clip : les éléments qui arrivent par le côté (Reveal from="left"/"right")
          ne doivent pas élargir la page sur mobile avant leur apparition */}
      <main className="flex-1 overflow-x-clip">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
