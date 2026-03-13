import { Zap, ShieldCheck, Wifi, Coffee, Music, Tv } from "lucide-react";

const amenities = [
  {
    icon: <Zap className="w-8 h-8 text-orange-500" />,
    title: "Constant Electricity",
    description: "Never miss a beat with our heavy-duty backup power systems. 24/7 electricity guaranteed."
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-orange-500" />,
    title: "24/7 Security",
    description: "Your safety is our priority. Round-the-clock professional security and CCTV monitoring."
  },
  {
    icon: <Wifi className="w-8 h-8 text-orange-500" />,
    title: "Free High-Speed Wi-Fi",
    description: "Stay connected with our complimentary premium fiber internet throughout the premises."
  },
  {
    icon: <Coffee className="w-8 h-8 text-orange-500" />,
    title: "Complimentary Breakfast",
    description: "Start your day right with a delicious fresh breakfast included in your room rate."
  },
  {
    icon: <Music className="w-8 h-8 text-orange-500" />,
    title: "Vibrant Outer Bar",
    description: "Experience the best nightlife in Ikotun at our groovy outdoor lounge and bar."
  },
  {
    icon: <Tv className="w-8 h-8 text-orange-500" />,
    title: "Modern Amenities",
    description: "Smart TVs, air conditioning, and premium bedding in every single room."
  }
];

export default function Amenities() {
  return (
    <section id="amenities" className="py-24 px-4 bg-zinc-950 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-orange-500/5 blur-[120px] rounded-full" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-orange-500 font-bold uppercase tracking-widest text-sm mb-4">World Class Service</h2>
          <p className="text-4xl md:text-5xl font-black tracking-tight mb-6">WHY SUNNYVALE?</p>
          <div className="w-20 h-1.5 bg-orange-500 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {amenities.map((item, index) => (
            <div
              key={index}
              className="glass-card p-8 rounded-3xl hover:border-orange-500/50 transition-all group"
            >
              <div className="mb-6 p-3 bg-zinc-800/50 w-fit rounded-2xl group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">{item.title}</h3>
              <p className="text-gray-400 leading-relaxed text-sm">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
