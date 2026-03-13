import Link from "next/link";
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-zinc-950 text-gray-300 py-12 px-4 border-t border-orange-500/10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        <div className="space-y-4">
          <h3 className="text-2xl font-bold text-orange-500 tracking-tighter">SUNNYVALE</h3>
          <p className="text-sm leading-relaxed text-gray-400">
            A boutique 3-star hotel with a vibrant outer bar and restaurant.
            Experience the best of Ikotun-Egbe with constant power and modern comfort.
          </p>
          <div className="flex space-x-4 pt-2">
            <Link href="#" className="hover:text-orange-500 transition-colors"><Instagram size={20} /></Link>
            <Link href="#" className="hover:text-orange-500 transition-colors"><Facebook size={20} /></Link>
            <Link href="#" className="hover:text-orange-500 transition-colors"><Twitter size={20} /></Link>
          </div>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/" className="hover:text-orange-500 transition-colors">Home</Link></li>
            <li><Link href="#menu" className="hover:text-orange-500 transition-colors">Digital Menu</Link></li>
            <li><Link href="#amenities" className="hover:text-orange-500 transition-colors">Amenities</Link></li>
            <li><Link href="#location" className="hover:text-orange-500 transition-colors">Location</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Contact Info</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start">
              <MapPin size={18} className="mr-2 text-orange-500 shrink-0" />
              <span>Ikotun-Egbe, Lagos (Near SCOAN)</span>
            </li>
            <li className="flex items-center">
              <Phone size={18} className="mr-2 text-orange-500 shrink-0" />
              <span>+234 800 000 0000</span>
            </li>
            <li className="flex items-center">
              <Mail size={18} className="mr-2 text-orange-500 shrink-0" />
              <span>hello@sunnyvalehotel.com</span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Opening Hours</h4>
          <ul className="space-y-2 text-sm">
            <li className="flex justify-between">
              <span>Hotel & Rooms</span>
              <span className="text-orange-500">24/7</span>
            </li>
            <li className="flex justify-between">
              <span>Restaurant</span>
              <span className="text-orange-500">7AM - 11PM</span>
            </li>
            <li className="flex justify-between">
              <span>Groovy Bar</span>
              <span className="text-orange-500">12PM - Late</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-zinc-800 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} Sunnyvale Hotel & Bar. All rights reserved. Built for Lagos Living.
      </div>
    </footer>
  );
};

export default Footer;
