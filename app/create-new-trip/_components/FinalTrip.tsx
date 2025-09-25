import { Button } from "@/components/ui/button"
import { Globe2 } from "lucide-react"
import { useRouter } from "next/navigation"
import toast from "react-hot-toast"


function FinalTrip({disable} : any) {
  
  const router = useRouter();

  const handleOnClick = () => {
    return (
      toast.success("Hit the send button to view your trip plan" , {
        removeDelay : 2000,
      })
    )
  }

  const handleNavigate = (url : string) => {
    router.push(url);
  }

  return (
    <div 
      className = 'flex flex-col justify-center items-center p-3 bg-white/20 my-3 rounded-xl'
      onClick = {handleOnClick}
    >
      <Globe2 className = 'text-[#5a4228] animate-bounce'/>
      <h2 className = 'text-[#513b24]'>Planning your dream trip</h2>
      <p className = 'text-[#5a4127] font-medium'>
        Gathering best destinations , activities , and travel details for you.
      </p>
      <Button 
        className = 'mt-2 w-full bg-[#6b4e2e] cursor-pointer hover:bg-[#8b7052]'
        disabled = {disable}
        onClick = {() => handleNavigate('/my-trips')}
      >
        View Trip
      </Button>
    </div>
  )
}

export default FinalTrip