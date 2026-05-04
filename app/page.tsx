import { ContentSections } from "@/components/ContentSections";
import { FloatingActions } from "@/components/FloatingActions";
import { Hero } from "@/components/Hero";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <ContentSections />
      </main>
      <SiteFooter />
      <FloatingActions />
    </>
  );
}
