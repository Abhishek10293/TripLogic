import { Button } from "@/components/ui/button";
import { useState } from "react";

interface TripDurationProps {
  handleOnSend: () => void;
  handleSelectOption: (value: string) => void;
}


function TripDuration({handleOnSend , handleSelectOption} : TripDurationProps) {

  const [days , setDays] = useState<string>('3');

  return (
    <div className="bg-white/20 shadow-md rounded-4xl p-3 max-w-sm mx-auto flex flex-col gap-4 items-center mt-4">
      <p className="text-zinc-900 text-center mt-2">
        How many days are you planning for this trip?
      </p>

      <input
        type="range"
        min="0"
        max="10"
        value={days}
        onChange={(e) => setDays((e.target.value))}
        className="w-full accent-[#6b4e2e] cursor-pointer"
      />
      <span className="text-xl text-zinc-900 font-semibold">{days} days</span>

      <Button 
        className = "text-white px-6 py-2 rounded-lg cursor-pointer bg-[#6b4e2e] hover:bg-[#867742]"
        onClick = {() => {handleSelectOption(days); handleOnSend()}}
      >
        Confirm
      </Button>
    </div>
  )
}

export default TripDuration
