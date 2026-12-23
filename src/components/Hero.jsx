import BlurText from "../../components/BlurText";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <div className="flex max-w-3xl flex-col items-center px-5 text-center">
      <BlurText
        text="Find your next AI tool"
        delay={200}
        animateBy="words"
        direction="top"
        className="mb-6 justify-center text-center text-5xl font-bold text-white sm:text-7xl"
      />
      <p className="max-w-xl text-lg text-gray-300 sm:text-xl">
        A curated directory of AI tools for writing, research, coding, and creative work.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          to="/tools"
          className="rounded-full bg-violet-300 px-6 py-3 text-sm font-semibold text-[#15111d] transition hover:bg-white"
        >
          Explore all tools
        </Link>
        <a
          href="/#explore"
          className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/60"
        >
          Browse categories
        </a>
      </div>
    </div>
  );
}
