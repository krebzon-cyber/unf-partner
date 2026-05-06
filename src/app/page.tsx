import { Header } from "@/components/Header";
import { Hero } from "@/components/sections/Hero";
import { Testimonials } from "@/components/sections/Testimonials";
import { ForWhom } from "@/components/sections/ForWhom";
import { Services } from "@/components/sections/Services";
import { WhyMe } from "@/components/sections/WhyMe";
import { Proof } from "@/components/sections/Proof";
import { Industries } from "@/components/sections/Industries";
import { NotForYou } from "@/components/sections/NotForYou";
import { Consultation } from "@/components/sections/Consultation";
import { FAQ } from "@/components/sections/FAQ";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <Testimonials />
        <ForWhom />
        <Services />
        <WhyMe />
        <Proof />
        <Industries />
        <NotForYou />
        <Consultation />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
