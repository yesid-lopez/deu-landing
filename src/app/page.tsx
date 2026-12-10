import { Navigation } from "@/components/navigation";
import { Hero } from "@/components/hero";
import { Features } from "@/components/features";
import { AppShowcase } from "@/components/app-showcase";
import { ExamFacts } from "@/components/exam-facts";
import { HowItWorks } from "@/components/how-it-works";
import { Faq } from "@/components/faq";
import { DownloadCTA } from "@/components/download-cta";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <Features />
        <AppShowcase />
        <ExamFacts />
        <HowItWorks />
        <Faq />
        <DownloadCTA />
      </main>
      <Footer />
    </>
  );
}
