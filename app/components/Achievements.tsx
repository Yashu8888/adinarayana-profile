import { Award, Briefcase, Users, TrendingUp } from "lucide-react";

const achievements = [
  {
    icon: Award,
    title: "4× MDRT Achiever",
    desc: "Recognized for excellence in insurance and financial advisory.",
  },
  {
    icon: Briefcase,
    title: "26+ Years Experience",
    desc: "Extensive expertise in sales, insurance and client relationships.",
  },
  {
    icon: Users,
    title: "5000+ Families",
    desc: "Helping families secure their financial future with confidence.",
  },
  {
    icon: TrendingUp,
    title: "Trusted Advisor",
    desc: "Long-term financial planning tailored to every client.",
  },
];

export default function Achievements() {
  return (
    <section className="py-24">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl md:text-5xl font-bold text-center text-yellow-400">
          Professional Highlights
        </h2>

        <p className="mt-5 max-w-3xl mx-auto text-center text-gray-400 leading-8">
            A legacy of trust, excellence, and commitment built through years of dedicated service in insurance and financial planning.
        </p>

        <div className="grid md:grid-cols-2 gap-8 mt-14">
          {achievements.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-3xl border border-yellow-500/20 bg-white/5 p-8 hover:border-yellow-400 hover:bg-white/10 transition-all duration-300"
              >
                <Icon size={42} className="text-yellow-400" />

                <h3 className="mt-6 text-2xl font-bold">
                  {item.title}
                </h3>

                <p className="mt-3 text-gray-400 leading-8">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}