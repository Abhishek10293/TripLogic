"use client";

import { Timeline } from "@/components/ui/timeline";
import { Activity, Hotel, TripInfo } from "./ChatBox";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import HotelCard from "./HotelCard";
import PlaceCard from "./PlaceCard";
import { useTripDetail } from "@/app/provider";
import { useEffect, useState } from "react";

function Itinerary() {
  const tripContext = useTripDetail();
  const [tripData, setTripData] = useState<TripInfo | null>(null);

  useEffect(() => {
    if (tripContext?.tripDetailInfo) {
      setTripData(tripContext.tripDetailInfo);
    }
  }, [tripContext?.tripDetailInfo]);

  // Prepare timeline data
  const timelineData = tripData
    ? [
        {
          title: "Recommended Hotels",
          content: (
            <div className="flex flex-col gap-4">
              {tripData.hotels?.map((hotel: Hotel, idx: number) => (
                <HotelCard hotel={hotel} key={idx} />
              ))}
            </div>
          ),
        },
        ...(tripData.itinerary?.map((day, idx) => ({
          title: `Day ${day.day ?? idx + 1}`,
          content: (
            <div className="flex flex-col gap-3">
              <p>
                Best Time:{" "}
                <span className="text-primary font-bold">
                  {day.best_time_to_visit_day ?? "N/A"}
                </span>
              </p>
              <p className="italic">{day.day_plan}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {day.activities?.map((activity: Activity, aidx: number) => (
                  <PlaceCard item={activity} key={aidx} />
                ))}
              </div>
            </div>
          ),
        })) ?? []),
      ]
    : [];

  return (
    <div className="relative w-full overflow-auto h-[100vh] rounded-2xl">
      {tripData && timelineData.length > 0 ? (
        <Timeline data={timelineData} trip_data={tripData} />
      ) : (
        <div className="relative flex items-center justify-center h-full">
          <Image
            src="/banner.jpg"
            alt="banner-image"
            height={800}
            width={800}
            className="h-[700px] w-[900px] lg:h-[615px] lg:w-[800px] object-cover shadow-xl rounded-2xl"
          />
          <h2 className="absolute flex items-center gap-2 bottom-5 left-5 text-white text-2xl font-bold tracking-wider">
            <ArrowLeft />
            <p>Beyond Destinations — Towards Meaning...</p>
          </h2>
        </div>
      )}
    </div>
  );
}

export default Itinerary;
