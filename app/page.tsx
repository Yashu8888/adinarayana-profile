import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Expertise from "./components/Expertise";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { MessageCircle } from "lucide-react";
import Achievements from "./components/Achievements";

export default function Home() {
  return (
    <main className="bg-black text-white">
      <Navbar />
      <Hero />
      <About />
      <Expertise />
      <Achievements />
      <Contact />
      <Footer />
      
    <a
      href="https://wa.me/919866093454?text=Hello%20Mr.%20Saladi%20Adinarayana,%20I%20visited%20your%20website%20and%20would%20like%20to%20know%20more%20about%20your%20insurance%20and%20financial%20planning%20services."
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-full bg-green-600 px-5 py-4 text-white shadow-2xl hover:scale-105 hover:bg-green-700 transition-all duration-300"
    >
      <span className="text-3xl">💬</span>

      <div className="hidden md:block">
        <p className="text-sm font-semibold">
          Need Financial Guidance?
        </p>

        <p className="text-xs opacity-90">
          Chat on WhatsApp
        </p>
      </div>
    </a>
    
    </main>
  );
}