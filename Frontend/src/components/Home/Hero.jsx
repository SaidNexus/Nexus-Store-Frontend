import { ArrowRight, ShoppingBag } from "lucide-react";

export default function Hero() {
  return (
    <section
      className="
        relative overflow-hidden
        bg-gradient-to-br from-white via-blue-50/80 to-indigo-50/60
        py-28 pt-44
      "
    >
      {/* ── Background Blobs ── */}
      <div className="absolute -top-32 -left-32 w-[420px] h-[420px] bg-blue-200/40 rounded-full blur-[100px]" />
      <div className="absolute -bottom-32 -right-32 w-[420px] h-[420px] bg-purple-200/30 rounded-full blur-[100px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-sky-100/20 rounded-full blur-[120px]" />

      {/* ── Content ── */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-16 flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">

        {/* LEFT — Copy */}
        <div className="flex-1 max-w-xl text-center lg:text-left">
          <span className="inline-block px-4 py-1.5 text-xs font-semibold tracking-wide uppercase text-blue-600 bg-blue-100/80 rounded-full">
            Nexus Store 2026
          </span>

          <h1 className="mt-6 text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1.1] tracking-tight text-slate-900">
            Shop Everything <br />
            You Need,{" "}
            <span className="relative text-blue-600">
              Effortlessly
              <span className="absolute left-0 -bottom-1 w-full h-3 bg-blue-200/50 -z-10 rounded-sm" />
            </span>
          </h1>

          <p className="mt-6 text-base md:text-lg text-slate-500 leading-relaxed max-w-md mx-auto lg:mx-0">
            Discover electronics, fashion, home essentials, and more — curated
            for the modern lifestyle and delivered to your doorstep.
          </p>
        </div>

        {/* RIGHT — Hero Images */}
        <div className="flex-1 relative justify-center items-center hidden lg:flex">
          {/* Main Image */}
          <img
            style={{ animation: "floatSlow 6s ease-in-out infinite" }}
            className="w-[380px] xl:w-[440px] rounded-3xl shadow-2xl shadow-slate-300/50 rotate-2"
            src="/headPhone.png"
            alt="Premium Headphones"
          />

          {/* Clock */}
          <img
            style={{ animation: "floatMedium 5s ease-in-out infinite" }}
            className="
              absolute w-28 xl:w-36
              left-6 top-12
              rotate-[-6deg]
              hover:rotate-0 hover:scale-110
              transition-all duration-300
              rounded-2xl shadow-xl shadow-slate-300/40
            "
            src="/clock.png"
            alt="Smart Watch"
          />

          {/* Shoes */}
          <img
            style={{ animation: "floatFast 7s ease-in-out infinite" }}
            className="
              absolute w-28 xl:w-36
              right-6 bottom-10
              rotate-6
              hover:rotate-0 hover:scale-110
              transition-all duration-300
              rounded-2xl shadow-xl shadow-slate-300/40
            "
            src="/shoes.png"
            alt="Sneakers"
          />

          {/* Top Rated Badge */}
          <div
            className="
              absolute top-6 right-8
              flex items-center gap-3 px-4 py-2.5
              bg-white/80 backdrop-blur-md
              rounded-xl shadow-lg border border-white/50
              hover:scale-105 hover:-translate-y-1
              transition-all duration-300
            "
          >
            <div className="w-10 h-10 flex items-center justify-center bg-yellow-50 rounded-lg text-lg">
              ⭐
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-700">Top Rated</p>
              <p className="text-xs text-slate-400">4.9 (2.1k reviews)</p>
            </div>
          </div>

          {/* Price Tag */}
          <div
            className="
              absolute bottom-6 left-6
              px-5 py-3
              bg-white/80 backdrop-blur-md
              rounded-xl shadow-lg border border-white/50
              hover:scale-105 hover:-translate-y-1
              transition-all duration-300
            "
          >
            <p className="text-xs text-slate-400 uppercase tracking-wider font-medium">
              Premium Audio
            </p>
            <div className="flex items-center gap-2 mt-0.5">
              <p className="text-xl font-bold text-blue-600">$299</p>
              <p className="text-sm text-slate-400 line-through">$399</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}