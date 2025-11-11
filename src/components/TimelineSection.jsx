import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

import { albums } from "../api/albums";
import { singles } from "../api/singles";
import { movies } from "../api/movies";
import { novels } from "../api/novels";
import { videogames } from "../api/videogames";

export default function HeroTimelineSection() {
  const containerRef = useRef(null);
  const [activeYear, setActiveYear] = useState(null);
  const [targetYear, setTargetYear] = useState("");
  const [error, setError] = useState(null);
  const [reversed, setReversed] = useState(false);
  const [focusType, setFocusType] = useState("all");

  const typeColors = {
    albums: "bg-sky-500",
    singles: "bg-indigo-500",
    movies: "bg-rose-500",
    novels: "bg-emerald-500",
    videogames: "bg-yellow-500",
  };

  // Lav separate events arrays for novels med individuelle bøger
  const novelsEvents = novels.flatMap((series) =>
    series.books.map((book, i) => ({
      id: `${series.id}-${i}`,
      title: book.title, // bogtitlen uden nummer
      year: book.year,
      startYear: book.year,
      endYear: book.year,
      summary: book.summary,
      creator: series.creator,
      series: series.series ? `${series.series} #${i + 1}` : null, // Serienavn + nummer
      cover: book.cover,
      type: "novels",
    }))
  );

  // Alle events samlet
  const allEvents = [
    ...albums.map((e) => ({ ...e, type: "albums" })),
    ...singles.map((e) => ({ ...e, type: "singles" })),
    ...movies.map((e) => ({ ...e, type: "movies" })),
    ...novelsEvents,
    ...videogames.map((e) => ({ ...e, type: "videogames" })),
  ];

  // Beregn tidslinje
  const minYear = Math.min(...allEvents.map((a) => a.startYear ?? a.year));
  const maxYear = Math.max(...allEvents.map((a) => a.endYear ?? a.year));
  const allYears = Array.from({ length: maxYear - minYear + 1 }, (_, i) => minYear + i);
  const displayedYears = reversed ? [...allYears].reverse() : allYears;

  // Scroll fokus
  useEffect(() => {
    function updateFocus() {
      const container = containerRef.current;
      if (!container) return;

      const elements = container.querySelectorAll(".year-entry");
      const centerY = container.scrollTop + container.clientHeight / 2;

      let closest = null;
      let minDist = Infinity;

      elements.forEach((el) => {
        const elMid = el.offsetTop + el.offsetHeight / 2;
        const dist = Math.abs(elMid - centerY);
        if (dist < minDist) {
          minDist = dist;
          closest = el;
        }
      });

      if (closest) setActiveYear(parseInt(closest.dataset.year));
    }

    const container = containerRef.current;
    container?.addEventListener("scroll", updateFocus);
    window.addEventListener("resize", updateFocus);
    updateFocus();

    return () => {
      container?.removeEventListener("scroll", updateFocus);
      window.removeEventListener("resize", updateFocus);
    };
  }, [reversed]);

  const handleGoToYear = (e) => {
    e.preventDefault();
    setError(null);
    const yearNum = parseInt(targetYear);
    if (isNaN(yearNum) || yearNum < minYear || yearNum > maxYear) {
      setError(`Please enter a year between ${minYear} and ${maxYear}`);
      return;
    }
    const el = containerRef.current?.querySelector(`[data-year="${yearNum}"]`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      setActiveYear(yearNum);
    } else {
      setError("No events found for that year.");
    }
  };

  return (
    <section className="relative flex flex-col max-w-5xl mx-auto px-6 py-16 sm:py-24 gap-12 overflow-x-hidden">
      {/* HERO */}
      <div className="flex flex-col items-center text-center mb-12">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl sm:text-6xl md:text-7xl font-extrabold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-sky-400 to-indigo-500"
        >
          Matty G’s Pop-Culture History Trip
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-base sm:text-lg md:text-xl text-slate-700 max-w-xl mb-6"
        >
          Explore music, film, books, and games — year by year.
        </motion.p>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
        <form onSubmit={handleGoToYear} className="flex gap-2 w-full sm:w-auto">
          <input
            type="number"
            placeholder={`Year (${minYear}-${maxYear})`}
            value={targetYear}
            onChange={(e) => setTargetYear(e.target.value)}
            className="px-4 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-400 text-slate-700 w-full sm:w-40 text-center"
          />
          <button
            type="submit"
            className="px-4 py-2 bg-sky-500 hover:bg-sky-400 text-white rounded-lg font-semibold transition w-full sm:w-auto"
          >
            Go
          </button>
        </form>

        <button
          onClick={() => setReversed(!reversed)}
          className="px-4 py-2 border border-slate-400 rounded-lg hover:border-sky-400 text-slate-700 hover:text-sky-500 transition font-semibold w-full sm:w-auto"
        >
          {reversed ? "Oldest → Newest" : "Newest → Oldest"}
        </button>

        <select
          value={focusType}
          onChange={(e) => setFocusType(e.target.value)}
          className="px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-400 w-full sm:w-auto"
        >
          <option value="all">All</option>
          <option value="albums">Albums</option>
          <option value="singles">Singles</option>
          <option value="movies">Movies & TV</option>
          <option value="novels">Novels</option>
          <option value="videogames">Video Games</option>
        </select>
      </div>

      {error && <p className="text-center text-red-500 mb-6">{error}</p>}

      {/* TIMELINE */}
      <div
        ref={containerRef}
        className="flex flex-col gap-10 max-h-[80vh] overflow-y-auto overflow-x-hidden px-2"
      >
        {displayedYears.map((year) => {
          const yearEvents = allEvents.filter(
            (e) =>
              year >= (e.startYear ?? e.year) &&
              year <= (e.endYear ?? e.year) &&
              (focusType === "all" || e.type === focusType)
          );

          if (yearEvents.length === 0) return null;
          const isActive = activeYear === year;

          return (
            <div
              key={year}
              data-year={year}
              className={`year-entry relative pl-4 transition-all duration-500 ${
                isActive ? "opacity-100 scale-[1.02]" : "opacity-70"
              }`}
            >
              <h3
                className={`font-bold mb-2 transition-all duration-500 ${
                  isActive
                    ? "text-3xl sm:text-4xl text-sky-600"
                    : "text-lg sm:text-xl text-slate-500"
                }`}
              >
                {year}
              </h3>

              {yearEvents.map((event) => (
                <div
                  key={event.id}
                  className={`bg-white/70 backdrop-blur-sm rounded-2xl shadow-md hover:shadow-lg p-4 flex flex-col sm:flex-row gap-4 w-full max-w-[700px] mt-2 border-l-4 ${typeColors[event.type]}`}
                >
                  {event.cover && (
                    <img
                      src={event.cover}
                      alt={event.title}
                      className="w-full sm:w-24 h-24 object-cover rounded-xl flex-shrink-0"
                    />
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span
                        className={`w-3 h-3 rounded-full ${typeColors[event.type]}`}
                      ></span>
                      <h4 className="text-lg font-semibold truncate">
                        {event.title}
                      </h4>
                    </div>

                    {/* Vis artist for albums, creator + serienavn for novels */}
                    {(event.artist || event.creator) && (
                      <p className="text-sm text-slate-500 truncate">
                        {event.artist || event.creator}{" "}
                        {event.series ? `(${event.series})` : ""}
                      </p>
                    )}

                    {event.summary && (
                      <details className="mt-2 text-sm text-slate-600 cursor-pointer">
                        <summary className="text-sky-600 hover:underline font-semibold">
                          Read more
                        </summary>
                        <p className="mt-2">{event.summary}</p>
                      </details>
                    )}
                  </div>
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </section>
  );
}
