"use client";

import { useState } from "react";
import { Phone, Calendar, Users, User, Send } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    date: "",
    guests: "1",
    type: "Room Booking"
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Hello Sunnyvale! I'd like to make a reservation.%0A%0A*Name:* ${formData.name}%0A*Date:* ${formData.date}%0A*Guests:* ${formData.guests}%0A*Type:* ${formData.type}`;
    const whatsappUrl = `https://wa.me/2348000000000?text=${message}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <section id="booking" className="py-24 px-4 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Reservation Form */}
          <div id="reservation-form">
            <h2 className="text-orange-500 font-bold uppercase tracking-widest text-sm mb-4">Book Your Experience</h2>
            <p className="text-4xl md:text-5xl font-black tracking-tight mb-8">SECURE A SPOT</p>

            <form onSubmit={handleSubmit} className="glass-card p-8 md:p-10 rounded-[40px] space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-400 ml-1">Full Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-orange-500" />
                  <input
                    type="text"
                    required
                    placeholder="Enter your name"
                    className="w-full bg-zinc-800/50 border border-white/5 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-orange-500 transition-all text-white"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-400 ml-1">Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-orange-500" />
                    <input
                      type="date"
                      required
                      className="w-full bg-zinc-800/50 border border-white/5 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-orange-500 transition-all text-white [color-scheme:dark]"
                      value={formData.date}
                      onChange={(e) => setFormData({...formData, date: e.target.value})}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-400 ml-1">Guests</label>
                  <div className="relative">
                    <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-orange-500" />
                    <select
                      className="w-full bg-zinc-800/50 border border-white/5 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-orange-500 transition-all text-white appearance-none"
                      value={formData.guests}
                      onChange={(e) => setFormData({...formData, guests: e.target.value})}
                    >
                      {[1, 2, 3, 4, 5, "6+"].map((num) => (
                        <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-400 ml-1">Reservation Type</label>
                <div className="flex gap-4">
                  {["Room Booking", "Bar Table"].map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setFormData({...formData, type})}
                      className={`flex-1 py-3 rounded-xl font-bold border transition-all ${
                        formData.type === type
                        ? "bg-orange-500 border-orange-500 text-black"
                        : "bg-zinc-800/50 border-white/5 text-gray-400"
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-orange-600 hover:bg-orange-700 text-white font-black py-5 rounded-2xl text-lg flex items-center justify-center space-x-2 transition-all shadow-xl shadow-orange-600/20"
              >
                <span>Reserve via WhatsApp</span>
                <Send className="w-5 h-5" />
              </button>
            </form>
          </div>

          {/* Location & Info */}
          <div id="location" className="space-y-12">
            <div>
              <h3 className="text-2xl font-bold mb-6 flex items-center">
                <span className="w-10 h-10 bg-orange-500/20 rounded-full flex items-center justify-center mr-4">
                  <Phone className="w-5 h-5 text-orange-500" />
                </span>
                Immediate Assistance
              </h3>
              <p className="text-gray-400 mb-6">
                Need help or want to order room service right now? Call our 24/7 front desk.
              </p>
              <a
                href="tel:+2348000000000"
                className="inline-flex items-center px-8 py-4 bg-white text-black font-black rounded-full hover:bg-orange-500 hover:text-white transition-all text-xl"
              >
                +234 800 000 0000
              </a>
            </div>

            <div className="space-y-6">
              <h3 className="text-2xl font-bold flex items-center">
                <span className="w-10 h-10 bg-orange-500/20 rounded-full flex items-center justify-center mr-4">
                  <Calendar className="w-5 h-5 text-orange-500" />
                </span>
                Find Us
              </h3>
              <div className="w-full h-[300px] rounded-[40px] overflow-hidden border border-white/10 grayscale hover:grayscale-0 transition-all duration-700">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15856.326244677764!2d3.250523!3d6.511394!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b8466b0f50875%3A0x6d9536098059040!2sIkotun-Egbe%2C%20Lagos!5e0!3m2!1sen!2sng!4v1700000000000!5m2!1sen!2sng"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
              <p className="text-gray-400 text-center font-medium">
                Ikotun-Egbe, Lagos (Near SCOAN / Ikotun Bus Stop)
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
