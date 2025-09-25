import React from 'react'
import ChatBox from './_components/ChatBox'
import Itinerary from './_components/Itinerary'

function CreateNewTrip() {
  return (
    <div className = 'px-5 xs:px-10 sm:px-20 lg:px-25 xl:px-30'>
      <div 
       className="fixed top-0 left-0 w-full h-[100vh] -z-10 bg-cover bg-center transition-opacity duration-500"
       style = {{
          backgroundImage : "url('/bg.png')"
        }} 
      />
      <div className = 'h-[87vh] -mb-5'>
       <ChatBox/>
      </div>
    </div>
  )
}

export default CreateNewTrip
