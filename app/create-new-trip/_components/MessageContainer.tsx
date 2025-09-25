"use client"

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import { Loader, Send } from 'lucide-react'
import GroupSize from './GroupSize'
import Budget from './Budget'
import TripDuration from './TripDuration'
import FinalTrip from './FinalTrip';
import { useMutation } from 'convex/react';
import { api } from '@/convex/_generated/api';
import { useTripDetail, useUserDetail } from '@/app/provider';
import { useEffect, useRef } from "react";

export interface Msg {
  role : string;
  content : string;
  ui? : string;
}

export interface TripInfo {
  budget : string;
  destination : string;
  duration : string;
  group_size : string;
  hotels : Hotel[];
  itinerary : ItineraryType[];
  origin : string;
}

export interface Hotel {
  hotel_name : string;
  hotel_address : string;
  price_per_night : string;
  hotel_image_url : string;
  geo_coordinates : {
    latitude : number;
    longitude : number;
  };
  rating : number;
  description : string;
}

export interface ItineraryType {
  day : number;
  day_plan : string;
  best_time_to_visit_day : string;
  activities : Activity[];
}

export interface Activity {
  place_name : string;
  place_details : string;
  place_image_url : string;
  geo_coordinates : {
    latitude : number;
    longitude : number;
  };
  place_address : string;
  ticket_pricing : string;
  time_travel_each_location : string;
  best_time_to_visit : string;
}

function MessageContainer({setUserInput , tripDetails , handleOnSend , messages , loading} : {setUserInput : any , tripDetails : any , handleOnSend : any , messages : any , loading : any}) {


  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = scrollRef.current;
    if(container) container.scrollIntoView({behavior : "smooth"});
  } , [messages , loading]);

  const renderGenUI = (ui : string) => {
    if(ui === 'budget'){
      return <Budget 
        handleOnSend = {handleOnSend}
        handleSelectOption={(v : string) => setUserInput(v)}
      />
    }
    else if(ui === 'groupSize'){
     return <GroupSize 
       handleOnSend = {handleOnSend}
       handleSelectOption={(v : string) => setUserInput(v)}
     />
    }
    else if(ui === 'tripDuration'){
      return (
        <TripDuration 
          handleOnSend = {handleOnSend}
          handleSelectOption={(v : string) => setUserInput(v)}
        />
      )
    }
    else if(ui === 'final'){
     return  <FinalTrip disable = {!tripDetails}/>
    }
    return null;
  }

  // console.log("msg length --> " , messages.length);

  return (
    <span className = {messages.lenth > 0 ? '' : 'h-[20vh]'}>
      {messages.length > 0 && <div className = ' m-2 overflow-y-auto pb-24 h-[70vh]'>
        <section className = 'flex-1 overflow-y-auto p-3'>
          {
            messages.map((msg : Msg , idx : number) => (
              msg.role === 'user' ? 
              <div className = 'flex justify-end m-3'  key = {idx}>
                  <div className = 'text-sm sm:text-base tracking-wide shadow-xl max-w-lg bg-[#6B4E2E] text-white px-4 py-2 rounded-4xl'>
                    {msg.content}
                  </div>
                </div>
              :
                <div className = 'flex justify-start m-3 ml-0' key = {idx}>
                  <div className = 'text-sm sm:text-base font-medium tracking-wide shadow-xl max-w-lg bg-[#c5ae98] text-[#3B2F2F] p-4 rounded-4xl leading-relaxed '>

                    <ReactMarkdown
                      remarkPlugins={[remarkGfm]}
                      rehypePlugins={[rehypeHighlight]}
                    >
                      {msg.content}
                    </ReactMarkdown>
                    {renderGenUI(msg.ui ?? '')}
                  </div>
                </div>
            ))
          }

          {
            loading &&  
            <div className = 'flex justify-start m-5'>
              <div className = 'max-w-lg bg-[#c5af8d] text-white px-4 py-2 rounded-lg'>
                <Loader className = 'animate-spin'/>
              </div>
            </div>
          }

          <div ref = {scrollRef}/>
        </section>
      </div>}
    </span>
  )
}

export default MessageContainer
