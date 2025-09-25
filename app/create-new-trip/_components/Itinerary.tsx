"use client"

import { Timeline } from "@/components/ui/timeline";
import { Activity, Hotel, TripInfo } from "./ChatBox";
import Image from "next/image";
import { ArrowLeft, Clock, ExternalLink, Star, Ticket, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import HotelCard from "./HotelCard";
import PlaceCard from "./PlaceCard";
import { useTripDetail } from "@/app/provider";
import { useEffect, useState } from "react";

function Itinerary() {
  // @ts-ignore
  const { tripDetailInfo, setTripDetailInfo } = useTripDetail();
  const [trip_data , setTripData] = useState<TripInfo | null>(null);

  useEffect(() => {
    // console.log("control reaches here ---> \n" , tripDetailInfo);
     tripDetailInfo && setTripData(tripDetailInfo);
  } , [tripDetailInfo]);

  const data = [
    {
      title: "Recommended Hotels",
      content: (
        <div className="flex flex-col gap-4">
          {(trip_data?.hotels ?? []).map((hotel: Hotel, idx: number) => (
            <HotelCard hotel={hotel} key={idx} />
          ))}
        </div>
      ),
    },
    ...(trip_data?.itinerary ?? []).map((dayData, idx: number) => ({
      title: `Day ${dayData?.day ?? ''}`, // Fallback to empty string if day is missing
      content: (
        <div className="flex flex-col gap-3">
          <p>
            Best Time: <span className="text-primary font-bold">{dayData?.best_time_to_visit_day ?? 'N/A'}</span>
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {(dayData?.activities ?? []).map((item: Activity, idx: number) => (
              <PlaceCard item={item} key={idx} />
            ))}
          </div>
        </div>
      ),
    })),
  ];

  return (
    <div className="relative w-full overflow-auto h-[100vh] rounded-2xl">
      
      {trip_data ? <Timeline data={data} trip_data={trip_data} /> 
       : 
       <div className = 'relative'>
          <Image
            src = {'/banner.jpg'}
            alt = {'banner-image'}
            height = {800}
            width = {800} 
            className = 'h-[700px] w-[900px] lg:h-[615px] lg:w-[800px] object-cover shadow-xl rounded-2xl'
          />
          <h2 className = 'absolute flex items-center gap-2 bottom-5 left-5 text-white text-2xl font-bold tracking-wider font-'>
            <ArrowLeft/> 
            <p>Beyond Destinations — Towards Meaning...</p>
          </h2>
       </div>
      }
    </div>
  );
}

export default Itinerary;
