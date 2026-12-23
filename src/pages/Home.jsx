"use client";
import Carousel from "../components/ui/carousel.jsx";
import Hero from "../components/Hero";
import ItemCard from "../components/ItemCard.jsx";
import LightRays from "../../components/LightRays.jsx";
import React from "react";
import { Link } from "react-router-dom";
import { categories } from "../data/categories";
import { tools } from "../data/tools.js";

import {
  news1,
  news2,
} from "../assets";

export default function Home() {
  const [currentNewsIndex, setCurrentNewsIndex] = React.useState(0);

  const handlePreviousNews = () => {
    setCurrentNewsIndex((prevIndex) =>
      prevIndex === 0 ? news.length - 1 : prevIndex - 1,
    );
  };

  const handleNextNews = () => {
    setCurrentNewsIndex((prevIndex) =>
      prevIndex === news.length - 1 ? 0 : prevIndex + 1,
    );
  };



  const news = [
    {
      title: "OpenAI Expands ChatGPT With Real-Time Web Collaboration Features",
      decription:
        "OpenAI announced a new update to ChatGPT that allows teams to collaborate on shared AI workspaces in real time, aiming to improve productivity for businesses and remote teams. The feature also includes live document editing and AI-assisted meeting summaries.",
      author: "Emma Collins",
      date: "May 7, 2026",
      image: news1,
    },
    {
      title:
        "Anthropic Introduces Claude “Studio” for Enterprise AI Automation",
      decription:
        "Anthropic revealed Claude Studio, a new platform designed to help companies automate workflows using customizable AI agents. The launch focuses on secure enterprise integrations and improved transparency in AI-generated outputs.",
      author: "Daniel Harper",
      date: "May 6, 2026",
      image: news2,
    },
  ];

  return (
    <div className="flex w-full flex-col items-center overflow-x-hidden">
      <div style={{ width: "100%", height: "100vh", position: "relative" }}>
        <LightRays
          raysOrigin="top-center"
          raysColor="#ffffff"
          raysSpeed={1}
          lightSpread={0.5}
          rayLength={3}
          followMouse={true}
          mouseInfluence={0.1}
          noiseAmount={0}
          distortion={0}
          className="custom-rays"
          pulsating={false}
          fadeDistance={1}
          saturation={1}
        />
      </div>

      <div className="absolute inset-0 flex items-center justify-center z-10">
        <Hero />
      </div>

      <section className="w-full px-5 sm:px-8">
      <div className="mx-auto mb-10 mt-24 flex max-w-7xl flex-wrap items-end justify-between gap-4 scroll-mt-28" id="featured">
        <div className="text-left">
          <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-violet-300">Hand-picked</p>
          <h1 className="text-4xl font-semibold text-white">Featured tools</h1>
        </div>
        <Link to="/tools" className="rounded-full border border-white/15 px-5 py-2 text-sm text-gray-200 transition hover:border-violet-300 hover:text-white">
          Browse all tools
        </Link>
      </div>

      <div className="mx-auto flex max-w-7xl flex-wrap justify-center gap-6">
        {tools.map((tool) => (
          <div key={tool.title} className="w-full max-w-80">
            <ItemCard
              title={tool.title}
              description={tool.description}
              image={tool.image}
              creator={tool.creator}
              link={tool.link}
              tags={tool.tags}
            />
          </div>
        ))}
      </div>
      </section>

      <section className="mt-32 w-full px-5 sm:px-8">
        <div className="mx-auto max-w-7xl">
        <span className="flex items-center gap-5 mb-10 justify-center">
          <div className="w-20 h-0.5 bg-white"></div>
          <h1 className="text-2xl font-semibold">
            Choose From a Wide Range of Possibilities
          </h1>
          <div className="w-20 h-0.5 bg-white"></div>
        </span>
        <h1 className="text-4xl font-bold text-white" id="explore">Explore Your Needs</h1>

        <div className="relative h-full py-14">
          <Carousel slides={categories} />
        </div>
        </div>
      </section>

      <section className="mb-20 mt-32 w-full px-5 sm:px-8">
        <div className="mx-auto max-w-7xl">
        <span className="flex justify-center items-center gap-5 mb-10">
          <div className="w-20 h-0.5 bg-white"></div>
          <h1 className="text-2xl font-semibold">
            Keep Up to Date with the World of AI
          </h1>
          <div className="w-20 h-0.5 bg-white"></div>
        </span>

        <h1 id="news" className="text-4xl font-bold text-white scroll-mt-24">News</h1>

        {/* Carousel */}
        <div className="mt-12 flex items-center justify-center gap-4">
          <button
            onClick={handlePreviousNews}
            className="w-10 h-10 rounded-full border border-white hover:bg-white hover:text-black transition-all flex items-center justify-center"
            aria-label="Previous news"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
          <div className="flex w-full max-w-5xl flex-col-reverse items-center justify-between gap-8 rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-7 md:flex-row md:px-10 md:py-8">
            <div className="w-full">
              <h2 className="mb-6 text-left text-2xl font-bold md:text-4xl">
                {news[currentNewsIndex].title}
              </h2>

              <p className="text-left mb-5">
                {news[currentNewsIndex].decription}
              </p>

              <p className="text-left mb-5 text-gray-400">
                {news[currentNewsIndex].author}
              </p>

              <p className="text-right text-gray-400">
                {news[currentNewsIndex].date}
              </p>
            </div>

            <div className="w-full rounded-2xl shadow-sm md:max-w-md">
              <img
                src={news[currentNewsIndex].image}
                alt={news[currentNewsIndex].title}
                className="rounded-2xl w-full h-auto object-cover"
              />
            </div>
          </div>
          <button
            onClick={handleNextNews}
            className="w-10 h-10 rounded-full border border-white hover:bg-white hover:text-black transition-all flex items-center justify-center"
            aria-label="Next news"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>

        {/* Indicator */}
        <div className="flex justify-center gap-2 mt-5">
          {news.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentNewsIndex(index)}
              className={`w-2 h-2 rounded-full transition-colors ${index === currentNewsIndex ? "bg-white" : "bg-gray-600"
                }`}
              aria-label={`Go to news item ${index + 1}`}
            />
          ))}
        </div>
        </div>
      </section>
    </div>
  );
}
