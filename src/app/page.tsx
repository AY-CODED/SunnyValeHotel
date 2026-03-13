import Hero from "@/components/layout/Hero";
import Amenities from "@/components/layout/Amenities";
import Menu from "@/components/layout/Menu";
import Reviews from "@/components/layout/Reviews";
import Contact from "@/components/layout/Contact";

export default function Home() {
  return (
    <div>
      <Hero />
      <Amenities />
      <Menu />
      <Reviews />
      <Contact />
    </div>
  );
}
