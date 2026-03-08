import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import SectionDivider from "@/components/SectionDivider";
import HowItWorks from "@/components/HowItWorks";
import Services from "@/components/Services";
import Pricing from "@/components/Pricing";
import WhyChooseUs from "@/components/WhyChooseUs";
import BookingForm from "@/components/BookingForm";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Stats />
      <SectionDivider from="#1E3A8A" to="#F8FAFC" />
      <HowItWorks />
      <SectionDivider from="#F8FAFC" to="#ffffff" />
      <Services />
      <SectionDivider from="#ffffff" to="#1E3A8A" />
      <Pricing />
      <SectionDivider from="#1E3A8A" to="#F8FAFC" />
      <WhyChooseUs />
      <SectionDivider from="#F8FAFC" to="#ffffff" />
      <BookingForm />
      <SectionDivider from="#ffffff" to="#F8FAFC" />
      <Testimonials />
      <SectionDivider from="#F8FAFC" to="#0F172A" />
      <Contact />
      <Footer />
    </>
  );
}
