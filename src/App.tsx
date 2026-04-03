import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Partners from "./components/Partners";
import Challenges from "./components/Challenges";
import AISecurity from "./components/AISecurity";
import Web3Solutions from "./components/Web3Solutions";
import WhyChoose from "./components/WhyChoose";
import CaseStudies from "./components/CaseStudies";
import Stats from "./components/Stats";
import Insights from "./components/Insights";
import FAQ from "./components/FAQ";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans selection:bg-[#00E676] selection:text-black">
      <Navbar />
      <main>
        <Hero />
        <Partners />
        <Challenges />
        <AISecurity />
        <Web3Solutions />
        <WhyChoose />
        <CaseStudies />
        <Stats />
        <Insights />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
