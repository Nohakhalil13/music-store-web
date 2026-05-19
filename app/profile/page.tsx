"use client";

import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function ProfilePage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  if (status === "loading") {
    return (
      <div className="flex justify-center items-center min-h-[70vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
      </div>
    );
  }

  if (!session) return null;

  return (
    <div className="px-8 py-12 max-w-3xl mx-auto min-h-[70vh]">
      <div className="bg-white rounded-[40px] p-10 md:p-16 shadow-sm border border-gray-100 relative overflow-hidden">
        
        {/* Background Design */}
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-r from-purple-500 to-pink-500 opacity-10"></div>

        <div className="flex flex-col items-center relative z-10">
          {/* Profile Image */}
          <div className="relative mb-6">
            {session.user?.image ? (
              <img 
  src={session.user.image} 
  alt="Profile" 
  referrerPolicy="no-referrer" // <-- W zodyh hena kman
  className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-lg"
/>
            ) : (
              <div className="w-32 h-32 rounded-full bg-purple-500 text-white flex items-center justify-center text-4xl font-bold border-4 border-white shadow-lg">
                {session.user?.name?.charAt(0) || "U"}
              </div>
            )}
          </div>

          {/* User Info */}
          <h1 className="text-3xl font-serif text-gray-900 mb-2">{session.user?.name}</h1>
          <p className="text-gray-500 mb-10">{session.user?.email}</p>

          {/* Action Buttons */}
          <div className="flex flex-col w-full max-w-sm gap-4">
            <Link 
              href="/cart"
              className="w-full bg-gray-50 text-gray-900 py-4 rounded-2xl text-center font-bold border border-gray-100 hover:bg-purple-50 transition-colors"
            >
              View My Cart
            </Link>
            
            <button 
              onClick={() => signOut({ callbackUrl: "/" })}
              className="w-full bg-red-50 text-red-500 py-4 rounded-2xl font-bold border border-red-100 hover:bg-red-100 transition-colors mt-4"
            >
              Sign Out
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}