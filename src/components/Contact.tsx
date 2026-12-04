import { ContactForm } from "@/components/ContactForm";
import { ScanReveal } from "@/components/ScanReveal";
import { SectionHeading } from "@/components/SectionHeading";
import { contact } from "@/data/site";

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-titre"
      className="relative isolate scroll-mt-20 border-t border-line py-20 lg:py-28"
    >
      {/* Halo rouge derrière le formulaire */}
      <div className="absolute left-1/2 top-1/2 -z-10 size-125 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[140px]" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading id="contact-titre" title={contact.title} subtitle={contact.subtitle} />

        <ScanReveal className="mx-auto max-w-2xl">
          <div className="neon-card">
            <ContactForm />
          </div>
        </ScanReveal>
      </div>
    </section>
  );
}
