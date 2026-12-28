import About from "@/Components/About";
import Benefits from "@/Components/Benefits";
import Cta from "@/Components/Cta";
import Hero from "@/Components/Hero";
import Industries from "@/Components/Industries";
import ProductsRange from "@/Components/Products";
import WhyChoose from "@/Components/WhyChoose"
import Faq from "@/Components/Faq";
import Image from "next/image";
import Clint from "@/Components/Client";
import Testimonials from "@/Components/Testimonials";
import VayuSections from "@/Components/VayuSection";


export default function Home() {
  return (
    <>

  <Hero/>

  <About/>
  <Clint/>
  <ProductsRange/>
  <VayuSections/>
  <Cta/>
    <WhyChoose/>
  <Industries/>
  <Benefits/>
  <Testimonials/>
  <Faq/>

  </>
  );
}
