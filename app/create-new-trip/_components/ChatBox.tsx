"use client"

import { useEffect, useState } from "react";
import MessageBar from "./MessageBar"
import MessageContainer from "./MessageContainer"
import axios from "axios";
import { useTripDetail, useUserDetail } from "@/app/provider";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { v4 as uuidv4 } from 'uuid';
import toast from "react-hot-toast";
import EmptyChat from "./EmptyChat";
import { BlurFade } from "@/components/magicui/blur-fade";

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

function ChatBox() {

  const [userInput , setUserInput] = useState<string>('');
  const [messages , setMessages] = useState<Msg[]>([]);
  const [loading , setLoading] = useState<boolean>(false);
  const [isFinal , setIsFinal] = useState<boolean>(false);
  const [tripDetails , setTripDetails] = useState<TripInfo>();
  const [error , setError] = useState<string>('');

  const {userDetails , setUserDetails} = useUserDetail();
  // @ts-ignore
  const {tripDetailInfo , setTripDetailInfo} = useTripDetail();
  // console.log("userDetails from ChatBox ------->\n" , userDetails);

  const saveTripDetail = useMutation(api.tripDetails.CreateTripDetail);

  useEffect(() => {
    const lastMsg = messages[messages.length - 1];
    if(lastMsg?.ui === 'final'){
      setIsFinal(true);
      setUserInput('Ok , great!');
      handleOnSend();
    }
  } , [messages]);

  const handleOnSend = async () => {
    if (!userInput?.trim()) return;

    const newMsg: Msg = { role: 'user', content: userInput };
    setMessages((prev) => [...prev, newMsg]);
    setUserInput('');

    try {
      setLoading(true);

      // Create a clean version for API (no UI field)
      const cleanMessages = [...messages, newMsg].map(({ role, content }) => ({
        role,
        content
      }));

      const response = await axios.post('/api/ai-model', {
        messages: cleanMessages, // send only allowed fields
        isFinal
      });

      // console.log("response from model --> \n" , response.data);

      if (!isFinal) {
        setMessages((prev) => [
          ...prev,
          {
            role: 'assistant',
            content: response.data?.resp,
            ui: response.data?.ui
          }
        ]);
      }
      else{
        setTripDetails(response?.data?.trip_plan);
        setTripDetailInfo(response?.data?.trip_plan);
        // console.log("trip detail info ---> \n" , tripDetailInfo);
        try{
          await saveTripDetail({
            tripDetail : response?.data?.trip_plan,
            tripId : uuidv4(),
            uid : userDetails?._id,
          });

          toast.success("Your trip detail is saved in My Trips" , {
            className : '',
            duration : 5000,
          })
        }
        catch(e){
          setError("error occured");
          toast.error("please try again" , {
            position : 'bottom-center',
            className : 'text-sm h-[50px]',
          });
          // console.log("error occured due to the databse --> \n" , e);
        }
      }

    } catch (error) {
      setError("error occured");
      toast.error("Please try again" , {
        position : 'bottom-center',
        className : 'text-sm bg-black h-[50px]',
      });
      // console.error('Error sending message:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className = 'h-[87vh]'>
      {
        messages.length === 0 && 
        <BlurFade delay = {0.12} duration = {1}>
          <EmptyChat handleSelectOption = {(v : string) => setUserInput(v)}/>
        </BlurFade>
      }
     <MessageContainer setUserInput = {setUserInput} tripDetails={tripDetails} handleOnSend = {handleOnSend} messages = {messages} loading = {loading} />
     <BlurFade delay = {0.24} duration = {0.5}>
        <MessageBar 
        userInput = {userInput} setUserInput={setUserInput} handleOnSend={handleOnSend}
        />
     </BlurFade>
    </div>
  )
}

export default ChatBox