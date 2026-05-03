import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import Services from "./components/sections/Services";
import WhyChooseUs from "./components/sections/WhyChooseUs";
import Booking from "./components/sections/Booking";
import Contact from "./components/sections/Contact";
import { Analytics } from "@vercel/analytics/react";

export default function App() {
  return (
    <>
      <Analytics />
      <Navbar />
      <main>
        <Hero />
        <Services />
        <WhyChooseUs />
        <Booking />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
