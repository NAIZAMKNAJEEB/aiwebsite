import Hero from "../components/Hero";
import Subheader from "../components/Subheader";
import Values from "../components/Values";
import Features from "../components/Features";
import Platform from "../components/Platform";
import Status from "../components/Status";
import Carousel from "../components/Carousel";
import Modal from "../components/Modal";
import Blog from "@/components/Blog";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Subheader />
      <Values />
      <Features />
      <Platform />
      <Status />
      <Carousel />
      <Blog />
      <Contact />
      {/* <div className="container mx-auto text-center py-10">
        <Modal />
      </div> */}
    </>
  );
}
