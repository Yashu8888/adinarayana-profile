import { Phone, Mail, MessageCircle } from "lucide-react";

export default function Hero() {
  return (
    <section className="pt-36 pb-24">
      <div className="max-w-5xl mx-auto px-6 text-center">

        {/* Photo */}
        <div className="flex justify-center">
          <div className="relative group">
            <div className="absolute inset-0 rounded-full bg-yellow-500/20 blur-3xl"></div>

            <img
              src="/adinarayana.jpg"
              alt="Saladi Adinarayana"
              className="relative w-52 h-52 md:w-56 md:h-56 rounded-full object-cover border-2 border-yellow-400 shadow-[0_0_60px_rgba(234,179,8,0.25)] transition-all duration-500 group-hover:scale-105 group-hover:shadow-[0_0_90px_rgba(250,204,21,0.55)]"
            />
          </div>
        </div>

        {/* Name */}
        <h1 className="mt-10 text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-tight">
          Saladi Adinarayana
        </h1>

        {/* Designation */}
        <h2 className="mt-4 text-2xl md:text-3xl text-yellow-400 font-semibold">
          Chief Agency Development Manager
        </h2>

        {/* Company */}
        <p className="mt-3 text-xl text-gray-300 font-medium">
          Agency Sales • PNB MetLife India Insurance Co. Ltd.
        </p>

        {/* Tagline */}
        <p className="mt-8 max-w-3xl mx-auto text-lg md:text-xl leading-9 text-gray-400">
          Helping individuals and families protect what matters most through
          trusted insurance solutions and long-term financial planning.
        </p>

        {/* Stats */}
        <div className="mt-10 flex flex-wrap justify-center gap-8 text-center">

            <div>
                <h3 className="text-4xl font-bold text-yellow-400">26+</h3>
                <p className="text-gray-400">Years in Sales</p>
            </div>

            <div className="hidden md:block w-px bg-yellow-500/30"></div>

            <div>
                <h3 className="text-4xl font-bold text-yellow-400">5000+</h3>
                <p className="text-gray-400">Happy Families</p>
            </div>

            <div className="hidden md:block w-px bg-yellow-500/30"></div>

            <div>
                <h3 className="text-4xl font-bold text-yellow-400">4×</h3>
                <p className="text-gray-400">MDRT Achiever</p>
            </div>
        </div>

        {/* Buttons */}
        <div className="mt-14 flex flex-wrap justify-center gap-5">

          <a
            href="tel:+919866093454"
            className="flex items-center gap-2 rounded-full bg-yellow-500 px-8 py-4 text-black font-bold hover:scale-105 transition"
          >
            <Phone size={20} />
            Call Now
          </a>

          <a
            href="https://wa.me/919866093454?text=Hello%20Mr.%20Saladi%20Adinarayana,%0A%0AI%20visited%20your%20website%20and%20would%20like%20to%20learn%20more%20about%20your%20insurance%20and%20financial%20planning%20services.%20Please%20let%20me%20know%20a%20convenient%20time%20to%20connect.%0A%0AThank%20you."
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-full bg-green-600 px-8 py-4 text-white font-bold hover:scale-105 transition"
          >
            <MessageCircle size={20} />
            WhatsApp
          </a>

          <a
            href="mailto:saladi.adinarayana@pnbmetlife.co.in"
            className="flex items-center gap-2 rounded-full border border-yellow-500 px-8 py-4 text-yellow-400 font-bold hover:bg-yellow-500 hover:text-black transition"
          >
            <Mail size={20} />
            Email
          </a>

        </div>

      </div>
    </section>
  );
}