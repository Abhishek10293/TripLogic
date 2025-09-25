import Image from "next/image";
import Hero from "./_components/Hero";
import { PopularCityList } from "./_components/PopularCityList";
import CustomItineraries from "./_components/CustomItineraries";
import Footer from "./_components/Footer";

export default function Home() {
  return (
    <div className = 'overflow-x-hidden'>
      <div 
        className="fixed top-0 left-0 w-full h-[100vh] -z-10 bg-cover bg-center transition-opacity duration-500"
        style = {{
          backgroundImage : "url('/bg.png')"
        }} 
      />
     <Hero/>
     <PopularCityList/>
     <CustomItineraries/>
     <Footer/>
    </div>
  );
}