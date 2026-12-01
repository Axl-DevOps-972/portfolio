import { About } from "@/components/About";
import { BackToTop } from "@/components/BackToTop";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
      </main>
      <BackToTop />
    </>
  );
}
