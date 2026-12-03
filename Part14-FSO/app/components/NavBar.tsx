"use client"

import { useSession, signOut } from "next-auth/react"
import NavLink from "./NavLink"
import Notification from "./Notification"

export default function NavBar() {
  const { data: session } = useSession()

  return (
    <nav className="bg-gray-800 text-white px-6 py-4 flex items-center justify-between gap-4">
      <div className="flex items-center gap-4">  
        <NavLink href="/">home</NavLink>
        <NavLink href="/blogs">blogs</NavLink>
        <NavLink href="/users">users</NavLink>
        {session ? (
          <>
            <NavLink href="/blogs/new">new blog</NavLink>
            <NavLink href="/me">me</NavLink>
            <em className="text-gray-300">
              Profile: {session.user?.name}
            </em>
            <button 
              onClick={() => signOut()}
              className="bg-gray-600 hover:bg-gray-500 px-3 py-2 rounded text-sm"
            >
              Logout
            </button>
          </>
        ) : (
          <>
              <NavLink href="/login">login</NavLink>
              <NavLink href="/register">register</NavLink>
          </>
        )}
      </div>
      
      <div className="flex items-center gap-4">
        <Notification />
      </div>
    </nav>
  )
}