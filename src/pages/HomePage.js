import { Banner } from "../components/Banner";
import { AboutSection } from "../components/AboutSection";
import { Skills } from "../components/Skills";
import { FocusAreas } from "../components/FocusAreas";
import { Contact } from "../components/Contact";

export default function HomePage() {
  return (
    <>
      <Banner />
      <AboutSection />
      <Skills />
      <FocusAreas />
      {/* <Projects /> */}
      <Contact />
    </>
  );
}
