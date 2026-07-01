import {
  ShieldCheck,
  HeartPulse,
  GraduationCap,
  Landmark,
  PiggyBank,
  ChartNoAxesCombined,
} from "lucide-react";

const services = [
  {
    icon: ShieldCheck,
    title: "Term Insurance",
    desc: "Financial protection for your loved ones when they need it the most.",
  },
  {
    icon: GraduationCap,
    title: "Child Education Planning",
    desc: "Secure your child's dreams with a structured education plan.",
  },
  {
    icon: Landmark,
    title: "Retirement Planning",
    desc: "Build a comfortable and financially independent retirement.",
  },
  {
    icon: PiggyBank,
    title: "Savings & Investment",
    desc: "Smart financial solutions to grow your wealth consistently.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Wealth Creation",
    desc: "Long-term strategies designed to achieve your financial goals.",
  },
];

export default function Expertise() {
  return (
    <section id="expertise" className="py-24">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl md:text-5xl font-bold text-center text-yellow-400">
          Areas of Expertise
        </h2>

        <p className="text-center text-gray-400 mt-4 max-w-3xl mx-auto">
          Comprehensive insurance and financial planning solutions tailored to every stage of life.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-14">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="rounded-3xl border border-yellow-500/20 bg-white/5 p-8 hover:border-yellow-400 hover:-translate-y-2 transition-all duration-300"
              >
                <div className="w-16 h-16 rounded-2xl bg-yellow-500/10 flex items-center justify-center">
                  <Icon size={34} className="text-yellow-400" />
                </div>

                <h3 className="mt-6 text-2xl font-bold text-white">
                  {service.title}
                </h3>

                <p className="mt-4 text-gray-400 leading-7">
                  {service.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}