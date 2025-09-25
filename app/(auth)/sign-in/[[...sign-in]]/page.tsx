import { SignIn } from '@clerk/nextjs'

export default function SingIn() {
  return (
    <div className = 'flex items-center justify-center h-screen w-full'>
      <SignIn/>
    </div>
  )
}