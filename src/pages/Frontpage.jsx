import FloatingHeroTimeline from "../components/TimelineSection";

export default function FrontPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Floating Hero + Timeline */}
      <FloatingHeroTimeline />

      {/* Additional Content under timeline */}
      <section className="bg-slate-100 py-16 sm:py-24 px-6">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-700">
            Mere indhold
          </h2>
          <p className="text-slate-600">
            Artikler, anbefalinger, interviews eller andre relevante sektioner.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8">
            <div className="bg-white rounded-xl p-6 shadow hover:shadow-lg transition">
              <h3 className="font-semibold mb-2">Interview med artist</h3>
              <p className="text-slate-600 text-sm">
                Læs om hvordan bandet skabte deres ikoniske album i 1994.
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow hover:shadow-lg transition">
              <h3 className="font-semibold mb-2">Top 10 albums</h3>
              <p className="text-slate-600 text-sm">
                Vores liste over de mest indflydelsesrige albums gennem tiden.
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="text-center text-sm text-slate-400 py-10 bg-slate-900">
        © {new Date().getFullYear()} Musik Tidslinjen
      </footer>
    </div>
  );
}
