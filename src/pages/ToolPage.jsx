import { useEffect } from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { allTools } from "../data/tools.js";
import { categories } from "../data/categories";

export default function ToolPage() {
  const { toolName } = useParams();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [toolName]);

  // Find the tool. Decode URL param just in case.
  const tool = allTools.find((t) => t.title.toLowerCase() === decodeURIComponent(toolName).toLowerCase());

  if (!tool) {
    return <Navigate to="/" />;
  }

  return (
    <div className="mx-auto mb-20 mt-10 w-full max-w-7xl px-5 pt-32 sm:px-8">
      <div className="flex flex-col items-start gap-8 md:flex-row md:items-center">
        <div className="flex h-64 w-full shrink-0 items-center justify-center rounded-3xl bg-gray-300 p-8 md:w-80">
          {tool.image ? (
            <img src={tool.image} alt={tool.title} className="h-full w-full object-contain drop-shadow-2xl" />
          ) : (
            <span className="flex h-full w-full items-center justify-center text-7xl font-bold text-violet-700" aria-hidden="true">
              {tool.title.charAt(0)}
            </span>
          )}
        </div>

        <div className="flex min-w-0 flex-col items-start">
          <h1 className="mb-2 text-4xl font-bold text-white">{tool.title}</h1>
          <p className="mb-6 text-lg text-gray-400">by {tool.creator}</p>

          <p className="mb-5 text-left text-gray-300">{tool.description}</p>

          <div className="mb-5 flex flex-wrap items-center gap-2">
            <h2 className="mr-1 text-sm font-medium text-gray-300">Categories:</h2>
            {tool.categories.map((slug) => {
              const category = categories.find((item) => item.slug === slug);
              return category ? (
                <Link
                  key={slug}
                  to={`/category/${slug}`}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-violet-200 transition hover:border-violet-300"
                >
                  {category.title}
                </Link>
              ) : null;
            })}
          </div>

          <div className="flex flex-wrap items-start gap-2">
            <h2 className="mr-1 text-sm font-medium text-gray-300">Best for:</h2>
            <div className="flex flex-wrap gap-2">
              {tool.bestFor.map((bestFor, index) => (
                <span key={index} className="rounded-full border border-white/10 bg-gray-800 px-3 py-1 text-xs text-gray-200">{bestFor}</span>
              ))}
            </div>
          </div>

          <a
            href={tool.link}
            target="_blank"
            rel="noreferrer"
            className="mt-7 inline-flex h-12 items-center justify-center rounded-full bg-violet-300 px-6 text-sm font-semibold text-[#15111d] transition hover:bg-white"
          >
            Visit {tool.title}
          </a>
        </div>
      </div>
    </div>
  );
}