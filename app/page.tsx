import AboutMe from "./_components/AboutMe";
import ContactMe from "./_components/ContactMe";
import Hero from "./_components/Hero";
import Projects from "./_components/Projects";
import SeoSchema from "./_components/SeoSchema";

export default function Home() {
  return (
    <>
      <SeoSchema />
      <main className="min-h-screen relative flex flex-col items-center justify-center overflow-hidden ">
        <Hero />
        <AboutMe />
        {/* <Skills /> */}
        <Projects />
        <ContactMe />
      </main>
    </>
  );
}
