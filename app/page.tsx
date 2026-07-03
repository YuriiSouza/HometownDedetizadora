import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { TrustBar } from "@/components/TrustBar";
import { Services } from "@/components/Services";
import { Segments } from "@/components/Segments";
import { StatsBar } from "@/components/StatsBar";
import { History } from "@/components/History";
import { CTABanner } from "@/components/CTABanner";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <Services />
        <Segments />
        <StatsBar />
        <History />
        <CTABanner />
      </main>
      <Footer />
    </>
  );
}
