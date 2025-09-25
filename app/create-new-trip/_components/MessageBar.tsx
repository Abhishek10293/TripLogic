import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Send } from 'lucide-react'
import React from 'react'

function MessageBar({handleOnSend , userInput , setUserInput} : {handleOnSend : any , userInput : any , setUserInput : any}) {
  return (
    <div className = 'h-[1vh] w-full mx-2'>
      <section>
        <div className="relative rounded-2xl m-4 mt-6 bg-white shadow-sm">
          <Textarea
            placeholder = 'Start typing here'
            className="text-sm sm:text-base bg-[#f0ece7] w-full h-20 border-none outline-none focus:outline-none focus:ring-0 resize-none p-4 rounded-2xl"
            onChange = {(e) => setUserInput(e.target.value)}
            value = {userInput} 
          />
          <Button 
            size = {'icon'}
            className = 'absolute bottom-2 right-2 rounded-full cursor-pointer bg-[#6b4e2e] hover:bg-[#8f7150]'
            onClick = {handleOnSend}
          >
            <Send 
              className = 'h-3 w-3'
            />
          </Button>
        </div>
      </section>
    </div>
  )
}

export default MessageBar
