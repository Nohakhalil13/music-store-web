"use client";

import Link from "next/link";
import { signIn } from "next-auth/react"; // Import el function bta3t el login

export default function LoginPage() {
  return (
    <div className="flex justify-center items-center min-h-[80vh] px-4">
      <div className="bg-white p-10 rounded-[40px] shadow-sm border border-gray-100 max-w-md w-full">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-serif text-gray-900 mb-2">Welcome Back</h1>
          <p className="text-gray-500">Sign in to access your cart and music</p>
        </div>

        {/* Hena sh8alna el zorar */}
        <button 
          onClick={() => signIn("google", { callbackUrl: "/" })}
          className="w-full flex items-center justify-center gap-3 bg-white border-2 border-gray-100 text-gray-700 py-3.5 rounded-2xl text-lg font-bold hover:bg-gray-50 hover:border-gray-200 transition-all mb-6"
        >
          <svg className="w-6 h-6" viewBox="0 0 24 24">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
          </svg>
          Continue with Google
        </button>

        <div className="flex items-center gap-4 mb-6">
          <div className="flex-1 border-t border-gray-100"></div>
          <span className="text-gray-400 text-sm font-medium">OR</span>
          <div className="flex-1 border-t border-gray-100"></div>
        </div>

        <form className="flex flex-col gap-5">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">Email</label>
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="w-full bg-gray-50 border border-gray-200 px-5 py-3.5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:bg-white transition-all"
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">Password</label>
            <input 
              type="password" 
              placeholder="••••••••" 
              className="w-full bg-gray-50 border border-gray-200 px-5 py-3.5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:bg-white transition-all"
            />
          </div>
          
          <button type="button" className="w-full bg-gray-900 text-white py-4 rounded-2xl text-lg font-bold hover:bg-purple-600 transition-colors mt-2 shadow-md">
            Sign In
          </button>
        </form>

        <p className="text-center text-gray-500 mt-8">
          Do not have an account? <Link href="#" className="text-purple-500 font-bold hover:underline">Sign up</Link>
        </p>
      </div>
    </div>
  );
}