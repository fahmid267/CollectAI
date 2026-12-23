import { useSearchParams } from "react-router-dom";
import ItemCard from "../components/ItemCard";
import { categories } from "../data/categories";
import { allTools } from "../data/tools";

export default function ToolsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("q") || "";
  const selectedCategory = searchParams.get("category") || "";
  const normalizedSearch = search.trim().toLowerCase();
  const visibleTools = allTools.filter((tool) => {
    const matchesCategory =
      !selectedCategory || tool.categories.includes(selectedCategory);
    const searchableText = [
      tool.title,
      tool.creator,
      tool.description,
      ...tool.tags,
    ]
      .join(" ")
      .toLowerCase();

    return matchesCategory && searchableText.includes(normalizedSearch);
  });

  const updateFilter = (key, value) => {
    const nextParams = new URLSearchParams(searchParams);
    if (value) nextParams.set(key, value);
    else nextParams.delete(key);
    setSearchParams(nextParams);
  };

  return (
    <section className="mx-auto min-h-[65vh] w-full max-w-7xl px-5 pb-24 pt-36 sm:px-8">
      <div className="mb-10 text-left">
        <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-violet-300">
          The directory
        </p>
        <h1 className="text-4xl font-bold text-white sm:text-5xl">All AI tools</h1>
        <p className="mt-4 max-w-2xl text-base text-gray-400">
          Explore practical AI tools for creating, researching, coding, and getting more done.
        </p>
      </div>

      <div className="mb-8 flex flex-col gap-4 sm:flex-row">
        <label className="flex flex-1 items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-gray-300 focus-within:border-violet-400/60">
          <span aria-hidden="true">⌕</span>
          <input
            type="search"
            value={search}
            onChange={(event) => updateFilter("q", event.target.value)}
            placeholder="Search tools, creators, or capabilities"
            className="w-full appearance-none border-0 bg-transparent text-sm text-white outline-none ring-0 placeholder:text-gray-500 focus:border-0 focus:outline-none focus:ring-0"
            aria-label="Search all tools"
          />
        </label>
        <select
          value={selectedCategory}
          onChange={(event) => updateFilter("category", event.target.value)}
          className="rounded-2xl border border-white/10 bg-[#15131c] px-4 py-3 text-sm text-white outline-none focus:border-violet-400/60"
          aria-label="Filter by category"
        >
          <option value="">All categories</option>
          {categories.map((category) => (
            <option key={category.slug} value={category.slug}>
              {category.title}
            </option>
          ))}
        </select>
      </div>

      <div className="mb-6 flex items-center justify-between text-sm text-gray-400">
        <span>
          {visibleTools.length} {visibleTools.length === 1 ? "tool" : "tools"}
        </span>
        {(search || selectedCategory) && (
          <button
            type="button"
            onClick={() => setSearchParams({})}
            className="text-violet-300 transition hover:text-white"
          >
            Clear filters
          </button>
        )}
      </div>

      {visibleTools.length ? (
        <div className="grid grid-cols-1 justify-items-center gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleTools.map((tool) => (
            <div key={tool.title} className="w-full max-w-80">
              <ItemCard {...tool} />
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] px-6 py-16 text-center">
          <h2 className="text-xl font-semibold text-white">No tools found</h2>
          <p className="mt-2 text-gray-400">Try another search or category.</p>
        </div>
      )}
    </section>
  );
}
