"use client";

import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import FadeIn from "./FadeIn";

const stats = [
  { end: 26, suffix: "+", label: "Years in Sales" },
  { end: 5000, suffix: "+", label: "Happy Families" },
  { end: 4, suffix: "×", label: "MDRT Achiever" },
  { end: 100, suffix: "%", label: "Customer Commitment" },
];

export default function Highlights() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  return (
    <section className="py-20" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">

        <FadeIn>    
          <h2 className="text-4xl md:text-5xl font-bold text-center text-yellow-400">
            Professional Highlights
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-14">

            {stats.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-yellow-500/20 bg-white/5 p-8 text-center hover:border-yellow-500 hover:-translate-y-2 transition-all duration-300"
              >
                <h3 className="text-5xl font-bold text-yellow-400">
                  {inView ? (
                    <CountUp
                      end={item.end}
                      duration={2}
                      suffix={item.suffix}
                    />
                  ) : (
                    "0"
                  )}
                </h3>

                <p className="mt-3 text-gray-300">
                  {item.label}
                </p>
              </div>
            ))}

          </div>
        </FadeIn>  
      </div>
    </section>
  );
}