import { Button } from '@/components/ui/button'
import { SignInButton, UserButton, useUser } from '@clerk/nextjs'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'

const menuOptions = [
  {
    name : 'Features',
    path : '#feature-section'
  },
  {
    name : 'Destinations',
    path : '#destinations'
  }
  ,{
    name : 'Itineraries',
    path : '#itineraries',
  }
]

function Header() {

  const {user , isSignedIn} = useUser();

  const path = usePathname();
  // console.log(path);

  return (
    <div className="sticky top-0 z-50 bg-white/30 backdrop-blur-md border-b border-white/20">
      <div className = 'flex justify-between px-3 items-center border-b-1'>
        <div className = 'flex items-center gap-1'>
          <Link href = '/'>
            <Image
              src = {'/logo.png'}
              alt = {'logo'}
              width = {70}
              height = {70}
              className = 'object-contain'
            />
          </Link>
          <Link 
            href = '/'
            className = 'font-extrabold text-3xl text-[#6b4e2e]'>
            Nomigo
          </Link>
        </div>
        <div className = 'hidden sm:block'>
          <div className = 'flex justify-center items-center gap-10'>
            {
              menuOptions.map((item , idx) => (
                <Link
                  href = {item.path} 
                  key = {idx}
                  className = 'font-semibold text-md hover:scale-105 transition-al cursor-pointer hover:border-b hover:border-[#687864]'
                >
                  {item.name}
                </Link>
              ))
            }
          </div>
        </div>
        <div>
          {
            !user ? <SignInButton mode = 'modal'>
              <Button
                className = 'cursor-pointer rounded-full'
              >
                Get Started
              </Button>
            </SignInButton>
            : 
            path === '/create-new-trip' ?  
            <Link href = {'/my-trips'}>
              <Button
                className = 'cursor-pointer rounded-full'
              >
                My Trips
              </Button>
            </Link>
            : null
          }
        </div>
        {
          isSignedIn && 
          <div className = 'mr-10'>
            <UserButton afterSignOutUrl="/"/>
          </div>
        }
      </div>
    </div>
  )
}

export default Header
