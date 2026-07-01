import { Phone, Mail, MapPin } from "lucide-react";
import FadeIn from "./FadeIn";

export default function Contact() {
  return (
    <section id="contact" className="py-24">
      <div className="max-w-6xl mx-auto px-6">

        <FadeIn>
          <h2 className="text-4xl md:text-5xl font-bold text-center text-yellow-400">
            Let's Secure Your Future Together
          </h2>

          <p className="mt-5 max-w-3xl mx-auto text-center text-gray-400 leading-8">
            Whether you're looking for life insurance, health protection, retirement planning,
            or wealth creation, I'm here to provide trusted guidance and personalized financial solutions.
          </p>

          <div className="mt-14 grid md:grid-cols-3 gap-8">

            <a
              href="tel:+919866093454"
              className="rounded-2xl border border-yellow-500/20 bg-white/5 p-8 text-center hover:border-yellow-500 transition"
            >
              <Phone className="mx-auto text-yellow-400" size={40} />
              <h3 className="mt-5 text-2xl font-semibold">Call</h3>

              <p className="mt-2 text-gray-400">
                +91 98660 93454
              </p>
            </a>

            <a
              href="mailto:saladi.adinarayana@pnbmetlife.co.in"
              className="rounded-2xl border border-yellow-500/20 bg-white/5 p-8 text-center hover:border-yellow-500 transition"
            >
              <Mail className="mx-auto text-yellow-400" size={40} />
              <h3 className="mt-5 text-2xl font-semibold">Email</h3>

              <p className="mt-2 text-gray-400 break-all">
                saladi.adinarayana@pnbmetlife.co.in
              </p>
            </a>

            <a
              href="https://www.google.com/maps/search/?api=1&query=2nd+Floor+NVR+Complex+13%2F1%2F57+Opp+Apollo+Hospital+Main+Road+Suryaraopet+Kakinada+Andhra+Pradesh+533007"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl border border-yellow-500/20 bg-white/5 p-8 text-center hover:border-yellow-500 transition"
            >
              <MapPin className="mx-auto text-yellow-400" size={40} />
              <h3 className="mt-5 text-2xl font-semibold">Office Address</h3>

              <p className="mt-2 text-gray-400 leading-7">
                2nd Floor, NVR Complex,<br />
                13/1/57, Opp Apollo Hospital,<br />
                Main Road, Suryaraopet,<br />
                Sanjay Nagar PHC,<br />
                Kakinada, Andhra Pradesh - 533007
              </p>
            </a>

          </div>
        </FadeIn>
      </div>
    </section>
  );
}