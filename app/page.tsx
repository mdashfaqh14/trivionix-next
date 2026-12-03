import Hero from "@/components/sections/Hero";
import AboutUs from "@/components/sections/AboutUs";
import Services from "@/components/sections/Services";
import Projects from "@/components/sections/Projects";
import Process from "@/components/sections/Process";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import Testimonials from "@/components/sections/Testimonials";
import Pricing from "@/components/sections/Pricing";
import Faq from "@/components/sections/Faq";
import Footer from "@/components/sections/Footer";
import IntroProvider from "@/components/Intro";

export default function Page() {
  return (
    <IntroProvider>
    <main className="min-h-screen">
      <Hero />
      <AboutUs />
      <Services />
      <Projects />
      <Process />
      <WhyChooseUs />
      <Testimonials />
      <Pricing />
      <Faq />
      <Footer />
    </main>
    </IntroProvider>
  );
}
