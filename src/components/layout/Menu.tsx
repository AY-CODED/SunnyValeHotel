"use client";

import { useState } from "react";
import { Coffee, Utensils, Wine, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

const menuData = {
  breakfast: {
    title: "Complimentary Breakfast",
    description: "Served daily from 7:00 AM to 10:30 AM for all checked-in guests.",
    items: [
      { name: "Continental Breakfast", description: "Freshly baked pastries, toast, eggs to order, and seasonal fruits.", price: "Free for guests" },
      { name: "Nigerian Breakfast", description: "Akara and Pap or Yam and Egg Sauce with a side of plantain.", price: "Free for guests" },
      { name: "Tea & Coffee Service", description: "Selection of premium teas and freshly brewed Nigerian coffee.", price: "Free for guests" },
    ]
  },
  local: {
    title: "Local Delicacies",
    description: "Authentic Nigerian flavors prepared by our master chefs.",
    items: [
      { name: "Pounded Yam & Egusi", description: "Smooth pounded yam served with rich Egusi soup and your choice of protein.", price: "₦4,500" },
      { name: "Jollof Rice Special", description: "Smoky party-style Jollof rice with grilled chicken and fried plantain.", price: "₦3,800" },
      { name: "Catfish Pepper Soup", description: "Fresh catfish in a spicy, aromatic broth with local herbs.", price: "₦5,000" },
      { name: "Efo Riro & Semo", description: "Stir-fry spinach soup with assorted meats and smooth Semolina.", price: "₦4,200" },
    ]
  },
  bar: {
    title: "Bar & Lounge",
    description: "Chilled drinks and signature cocktails for the perfect Lagos night.",
    items: [
      { name: "Signature Cocktails", description: "Our mixologist's special blends including the 'Ikotun Sunset'.", price: "₦3,500" },
      { name: "Chilled Beers", description: "Star, Gulder, Heineken, and more, served ice cold.", price: "₦1,500" },
      { name: "Chapman", description: "The classic Nigerian mocktail with a Sunnyvale twist.", price: "₦2,000" },
      { name: "Premium Spirits", description: "A curated selection of the finest Whiskeys, Vodkas, and Gins.", price: "From ₦25,000 / Bottle" },
    ]
  }
};

type Category = keyof typeof menuData;

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState<Category>("local");

  const categories = [
    { id: "breakfast", label: "Breakfast", icon: <Coffee className="w-5 h-5" /> },
    { id: "local", label: "Local Delicacies", icon: <Utensils className="w-5 h-5" /> },
    { id: "bar", label: "Bar Drinks", icon: <Wine className="w-5 h-5" /> },
  ];

  return (
    <section id="menu" className="py-24 px-4 bg-black">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-orange-500 font-bold uppercase tracking-widest text-sm mb-4">Taste the Experience</h2>
          <p className="text-4xl md:text-5xl font-black tracking-tight mb-8">OUR DIGITAL MENU</p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as Category)}
              className={cn(
                "flex items-center space-x-2 px-6 py-3 rounded-full font-bold transition-all border",
                activeCategory === cat.id
                  ? "bg-orange-500 border-orange-500 text-black shadow-lg shadow-orange-500/20"
                  : "bg-zinc-900 border-zinc-800 text-gray-400 hover:border-orange-500/50"
              )}
            >
              {cat.icon}
              <span>{cat.label}</span>
            </button>
          ))}
        </div>

        {/* Menu Content */}
        <div className="glass-card rounded-[32px] p-8 md:p-12 animate-in fade-in zoom-in-95 duration-500">
          <div className="mb-10 text-center md:text-left">
            <h3 className="text-3xl font-bold mb-3">{menuData[activeCategory].title}</h3>
            <p className="text-gray-400 flex items-center justify-center md:justify-start">
              <Clock className="w-4 h-4 mr-2 text-orange-500" />
              {menuData[activeCategory].description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
            {menuData[activeCategory].items.map((item, index) => (
              <div key={index} className="group cursor-default">
                <div className="flex justify-between items-end mb-2">
                  <h4 className="text-xl font-bold text-white group-hover:text-orange-500 transition-colors">{item.name}</h4>
                  <div className="flex-grow border-b border-dashed border-zinc-700 mx-4 mb-1.5" />
                  <span className="text-orange-500 font-black">{item.price}</span>
                </div>
                <p className="text-gray-400 text-sm">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-zinc-500 text-sm mb-6">Price inclusive of all taxes and service charges.</p>
            <a
              href="tel:+2348000000000"
              className="inline-flex items-center justify-center bg-white text-black font-bold px-8 py-3 rounded-full hover:bg-orange-500 hover:text-white transition-all"
            >
              Call to Order Room Service
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
