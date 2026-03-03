import Navbar from "./components/NavBar";
import Hero from "./components/Hero";
import Problems from "./components/Problems";
import HowItWorks from "./components/HowItWorks";
import Features from "./components/Features";
import Audience from "./components/Audience";
import Waitlist from "./components/Waitlist";
import Footer from "./components/Footer";
import Calculator from "./components/Calculator";
import ComparisonSection from "./components/ComparisonSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Calculator />
      <ComparisonSection/>
      <HowItWorks />
      <Features />
      <Audience />
      <Waitlist />
      <Footer />
    </>
  );
}
