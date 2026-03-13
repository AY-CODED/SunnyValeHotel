import { Star, Quote } from "lucide-react";

const reviews = [
  {
    name: "Emeka Obi",
    role: "Business Traveler",
    text: "Sunnyvale is my go-to whenever I'm in Ikotun. The staff are incredibly friendly and the constant electricity is a lifesaver for my remote meetings. Truly a home away from home.",
    rating: 5
  },
  {
    name: "Titi Adebayo",
    role: "Local Resident",
    text: "The bar vibe is unmatched! It's groovy, safe, and the catfish pepper soup is easily the best in the area. Perfect spot for a weekend hangout with friends.",
    rating: 5
  },
  {
    name: "Samuel Johnson",
    role: "Weekend Guest",
    text: "Clean, modern rooms and a very professional front desk. I was impressed by the security measures and the fast Wi-Fi. Great value for money at ₦7,000.",
    rating: 5
  }
];

export default function Reviews() {
  return (
    <section id="reviews" className="py-24 px-4 bg-zinc-950 relative">
      {/* Decorative background element */}
      <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-orange-500/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-orange-500 font-bold uppercase tracking-widest text-sm mb-4">Guest Experiences</h2>
          <p className="text-4xl md:text-5xl font-black tracking-tight mb-6">WHAT OUR GUESTS SAY</p>
          <div className="w-20 h-1.5 bg-orange-500 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="glass-card p-8 rounded-[32px] flex flex-col relative group hover:bg-zinc-900/80 transition-all"
            >
              <Quote className="absolute top-6 right-8 w-10 h-10 text-orange-500/10 group-hover:text-orange-500/20 transition-colors" />

              <div className="flex space-x-1 mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-orange-500 fill-orange-500" />
                ))}
              </div>

              <p className="text-gray-300 italic mb-8 flex-grow leading-relaxed">
                "{review.text}"
              </p>

              <div className="flex items-center space-x-4 border-t border-white/5 pt-6">
                <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center font-bold text-black text-xl">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <p className="font-bold text-white">{review.name}</p>
                  <p className="text-sm text-gray-500">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center space-x-6 px-8 py-4 bg-zinc-900 rounded-full border border-white/5">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-zinc-900 bg-zinc-800" />
              ))}
              <div className="w-10 h-10 rounded-full border-2 border-zinc-900 bg-orange-500 flex items-center justify-center text-xs font-bold text-black">
                +200
              </div>
            </div>
            <p className="text-sm font-medium text-gray-400">
              Trusted by <span className="text-white font-bold">500+ happy guests</span> every month.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
