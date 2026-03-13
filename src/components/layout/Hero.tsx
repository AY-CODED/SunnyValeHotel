import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center scale-105 animate-pulse-slow"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2070&auto=format&fit=crop')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
        <div className="inline-flex items-center space-x-2 bg-orange-500/20 backdrop-blur-md border border-orange-500/30 px-4 py-2 rounded-full mb-6">
          <Star className="w-4 h-4 text-orange-500 fill-orange-500" />
          <span className="text-orange-500 text-sm font-bold tracking-wider uppercase">Lagos' Most Vibrant Escape</span>
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 tracking-tighter leading-[0.9]">
          STAY, DINE & <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-600">GET GROOVY</span>
        </h1>

        <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-300 mb-10 leading-relaxed">
          Experience premium comfort in the heart of Ikotun-Egbe. Modern rooms,
          authentic local delicacies, and a nightlife vibe like no other.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="#booking"
            className="group bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-full text-lg font-bold flex items-center transition-all w-full sm:w-auto justify-center"
          >
            Book Now from ₦7,000
            <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="#menu"
            className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-full text-lg font-bold transition-all w-full sm:w-auto"
          >
            Explore Menu
          </Link>
        </div>

        {/* Promo Badge */}
        <div className="mt-12 flex justify-center">
          <div className="glass-card p-4 rounded-2xl flex items-center space-x-4 max-w-xs text-left">
            <div className="bg-orange-500 w-12 h-12 rounded-full flex items-center justify-center shrink-0">
              <span className="text-black font-black">7K</span>
            </div>
            <div>
              <p className="font-bold text-white leading-tight">Signature Offer</p>
              <p className="text-sm text-gray-400">Includes complimentary breakfast for every guest.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
        <div className="w-1 h-12 rounded-full bg-gradient-to-b from-orange-500 to-transparent" />
      </div>
    </section>
  );
}
