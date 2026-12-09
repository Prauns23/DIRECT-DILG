import Navbar from "../components/landing/Navbar";
import Hero from "../components/landing/Hero";
import Features from "../components/landing/Features";
import Footer from "../components/landing/Footer";
import ProblemSection from "../components/landing/ProblemSection";


export default function Landing() {
  return (
    <div className="min-h-screen bg-sky text-navy">
      <Navbar />
      <Hero />
      <Features />
      <ProblemSection />
      <Footer />
    </div>
  );
}