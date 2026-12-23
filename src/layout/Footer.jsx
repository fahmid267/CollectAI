import { Link } from "react-router-dom";
import { categories } from "../data/categories";

export default function Footer() {
  return (
    <div className="border-t border-white/10 bg-[#08070d] px-5 py-12 sm:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 text-left sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link to="/" className="text-xl font-bold tracking-tight text-white">
            Collect<span className="text-violet-300">AI</span>
          </Link>
          <p className="mt-3 max-w-sm text-sm text-gray-400">
            Discover useful AI tools for the way you work, create, and learn.
          </p>
        </div>
        <nav aria-label="Footer directory links" className="flex flex-col items-start gap-2 text-sm text-gray-400">
          <h2 className="mb-1 font-semibold text-white">Directory</h2>
          <Link to="/tools" className="transition hover:text-white">All AI tools</Link>
          <a href="/#featured" className="transition hover:text-white">Featured tools</a>
          <a href="/#explore" className="transition hover:text-white">Explore categories</a>
          <a href="/#news" className="transition hover:text-white">AI news</a>
        </nav>
        <nav aria-label="Footer categories" className="flex flex-col items-start gap-2 text-sm text-gray-400">
          <h2 className="mb-1 font-semibold text-white">Categories</h2>
          {categories.map((category) => (
            <Link
              key={category.slug}
              to={`/category/${category.slug}`}
              className="transition hover:text-white"
            >
              {category.title}
            </Link>
          ))}
        </nav>
      </div>
      <p className="mx-auto mt-10 max-w-7xl border-t border-white/10 pt-5 text-left text-xs text-gray-500">
        © {new Date().getFullYear()} CollectAI. Tool information is provided for discovery.
      </p>
    </div>
  );
}
