"use client";

import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';

export default function Navbar() {
  const { data: session, status } = useSession();

  return (
    <nav className="bg-white shadow-sm border-b border-gray-100 py-4 px-8 flex justify-between items-center sticky top-0 z-50">
      <Link href="/" className="text-2xl font-serif font-bold text-gray-900">
        Discover<span className="text-purple-500">Music</span>
      </Link>

      <div className="flex gap-8 items-center font-medium text-gray-600">
        <Link href="/" className="hover:text-purple-500 transition-colors">Home</Link>
        <Link href="/cart" className="hover:text-purple-500 transition-colors">Cart</Link>
        
        {status === "authenticated" ? (
          <>
            <Link href="/profile" className="hover:text-purple-500 transition-colors">Profile</Link>
            <div className="flex items-center gap-4 border-l border-gray-200 pl-6">
              {session.user?.image ? (
                <img 
  src={session.user.image} 
  alt="Profile" 
  referrerPolicy="no-referrer" // <-- Zody el satr da hena
  className="w-10 h-10 rounded-full border-2 border-purple-100"
/>
              ) : (
                <div className="w-10 h-10 rounded-full bg-purple-500 text-white flex items-center justify-center font-bold">
                  {session.user?.name?.charAt(0) || "U"}
                </div>
              )}
              <button 
                onClick={() => signOut()}
               className="text-sm font-bold text-red-500 transition-colors hover:text-white hover:bg-red-500 px-4 py-2 rounded-full cursor-pointer"
              >
                Logout
              </button>
            </div>
          </>
        ) : (
          <Link href="/login" className="bg-gray-900 text-white px-5 py-2 rounded-full hover:bg-purple-600 transition-colors ml-4 shadow-md">
            Log In
          </Link>
        )}
      </div>
    </nav>
  );
}