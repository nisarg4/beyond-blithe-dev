import { useRef } from "react";
import Hero from "./Hero";
import Services from "./Services";
import InstagramFeed from "./InstagramFeed";
import About from "./About";
import ContactForm from "./ContactForm";
import Footer from "./Footer";
import { Toaster } from "./ui/toaster";

function Home() {
  const contactRef = useRef<HTMLDivElement>(null);

  const scrollToContact = () => {
    contactRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleServiceClick = (serviceId: string) => {
    // Scroll to contact form when a service is clicked
    scrollToContact();
  };

  return (
    <div className="w-full min-h-screen bg-white">
      <Hero onContactClick={scrollToContact} />
      <Services onServiceClick={handleServiceClick} />
      <InstagramFeed />
      <About />
      <div ref={contactRef}>
        <ContactForm />
      </div>
      <Footer />
      <Toaster />
    </div>
  );
}

export default Home;