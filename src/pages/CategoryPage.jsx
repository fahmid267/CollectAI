import { Link, Navigate, useParams } from "react-router-dom";
import ItemCard from "../components/ItemCard";
import { categories } from "../data/categories";
import { allTools } from "../data/tools";

export default function CategoryPage() {
  const { categorySlug } = useParams();
  const category = categories.find((item) => item.slug === categorySlug);

  if (!category) return <Navigate to="/tools" replace />;

  const categoryTools = allTools.filter((tool) =>
    tool.categories.includes(category.slug),
  );

  return (
    <section className="mx-auto min-h-[65vh] w-full max-w-7xl px-5 pb-24 pt-36 sm:px-8">
      <div className="mb-10 text-left">
        <Link
          to="/tools"
          className="mb-5 inline-flex text-sm text-violet-300 transition hover:text-white"
        >
          ← All tools
        </Link>
        <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-violet-300">
          Explore category
        </p>
        <h1 className="text-4xl font-bold text-white sm:text-5xl">
          {category.title}
        </h1>
        <p className="mt-4 text-gray-400">
          {categoryTools.length} curated {categoryTools.length === 1 ? "tool" : "tools"} for{" "}
          {category.title.toLowerCase()}.
        </p>
      </div>

      <div className="grid grid-cols-1 justify-items-center gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {categoryTools.map((tool) => (
          <div key={tool.title} className="w-full max-w-80">
            <ItemCard {...tool} />
          </div>
        ))}
      </div>
    </section>
  );
}
