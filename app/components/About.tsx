import FadeIn from "./FadeIn";

export default function About() {
  return (
    <section id="about" className="py-24">
      <div className="max-w-6xl mx-auto px-6">

        <div className="rounded-3xl border border-yellow-500/20 bg-white/5 backdrop-blur-md p-10 md:p-14 shadow-2xl">

          <h2 className="text-4xl md:text-5xl font-bold text-yellow-400 text-center">
            About Me
          </h2>

          <p className="mt-10 text-lg md:text-xl leading-9 text-gray-300 text-center">
            I am <span className="font-semibold text-white">Saladi Adinarayana</span>,
            Chief Agency Development Manager at
            <span className="font-semibold text-white">
              {" "}PNB MetLife India Insurance Co. Ltd.
            </span>
          </p>

          <p className="mt-8 text-lg leading-9 text-gray-400 text-center">
            With over <span className="text-yellow-400 font-semibold">26 years of sales experience</span>,
            I have dedicated my career to helping individuals and families secure
            their financial future through trusted insurance solutions, retirement
            planning, child education planning, wealth creation, and long-term
            financial protection.
          </p>

        </div>

      </div>
    </section>
  );
}