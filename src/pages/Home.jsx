import { Helmet } from "react-helmet-async";
import Hero from "../components/sections/Hero";
import SocialProof from "../components/sections/SocialProof";
import ServicesSnapshot from "../components/sections/ServicesSnapshot";
import WhyChooseUs from "../components/sections/WhyChooseUs";
import BeforeAfter from "../components/sections/BeforeAfter";
import Testimonials from "../components/sections/Testimonials";
import ServiceArea from "../components/sections/ServiceArea";
import CTABanner from "../components/sections/CTABanner";

export default function Home() {
  return (
    <>
      <Helmet>
        <title>
          Halifax Car Detailing Pro | Premium Auto Detailing in Halifax, NS
        </title>
        <meta
          name="description"
          content="Halifax's top-rated mobile car detailing service. Interior, exterior, ceramic coating, paint correction & more. Book today!"
        />
      </Helmet>
      <Hero />
      <SocialProof />
      <ServicesSnapshot />
      <WhyChooseUs />
      <BeforeAfter />
      <Testimonials />
      <ServiceArea />
      <CTABanner />
    </>
  );
}
