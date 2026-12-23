import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { categories } from "../data/categories";

export default function Navbar() {
  const [query, setQuery] = React.useState("");
  const navigate = useNavigate();

  const handleSearch = (event) => {
    event.preventDefault();
    const search = query.trim();
    navigate(search ? `/tools?q=${encodeURIComponent(search)}` : "/tools");
  };

  return (
    <div className="relative mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8">
      <Link to="/" className="text-xl font-bold tracking-tight text-white">
        Collect<span className="text-violet-300">AI</span>
      </Link>

      <nav
        aria-label="Main navigation"
        className="order-3 flex w-full items-center justify-center gap-5 overflow-visible text-sm text-gray-300 sm:absolute sm:left-1/2 sm:top-1/2 sm:order-none sm:w-auto sm:-translate-x-1/2 sm:-translate-y-1/2 sm:gap-6"
      >
        <a href="/#explore" className="whitespace-nowrap transition hover:text-white">
          Explore
        </a>
        <Link to="/tools" className="whitespace-nowrap transition hover:text-white">
          All tools
        </Link>
        <details className="group relative">
          <summary className="flex cursor-pointer list-none items-center gap-1 whitespace-nowrap transition hover:text-white [&::-webkit-details-marker]:hidden">
            Categories <span aria-hidden="true" className="text-xs">⌄</span>
          </summary>
          <div className="absolute left-0 top-full z-50 mt-3 grid min-w-56 gap-1 rounded-2xl border border-white/10 bg-[#15131c] p-2 shadow-2xl">
            {categories.map((category) => (
              <Link
                key={category.slug}
                to={`/category/${category.slug}`}
                onClick={(event) => {
                  event.currentTarget.closest("details")?.removeAttribute("open");
                }}
                className="rounded-xl px-3 py-2 text-left text-gray-300 transition hover:bg-white/10 hover:text-white"
              >
                {category.title}
              </Link>
            ))}
          </div>
        </details>
        <a href="/#news" className="whitespace-nowrap transition hover:text-white">
          AI news
        </a>
      </nav>

      <form
        onSubmit={handleSearch}
        role="search"
        className="flex min-w-0 flex-1 items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3 py-2 text-white sm:max-w-56"
      >
        <svg
          className="h-4 w-4 shrink-0 text-gray-400"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="w-full min-w-0 appearance-none border-0 bg-transparent text-sm outline-none ring-0 placeholder:text-gray-500 focus:border-0 focus:outline-none focus:ring-0"
          placeholder="Search tools"
          aria-label="Search tools"
        />
      </form>
    </div>
  );
}
