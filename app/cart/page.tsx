"use client";

import { useCartStore } from "@/src/store/cartStore";
import Link from "next/link";

export default function CartPage() {
  const cart = useCartStore((state) => state.cart);
  const removeFromCart = useCartStore((state) => state.removeFromCart);

  // N7seb el total price
  const totalPrice = cart.reduce((sum, item) => {
    return sum + (item.trackPrice || 0);
  }, 0);

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] px-4">
        <div className="bg-white p-12 rounded-[40px] shadow-sm border border-gray-100 text-center max-w-lg w-full">
          <span className="text-6xl mb-6 block">🛒</span>
          <h2 className="text-3xl font-serif text-gray-900 mb-4">Your Cart is Empty</h2>
          <p className="text-gray-500 mb-8">Looks like you have not added any music to your cart yet.</p>
          <Link 
            href="/"
            className="bg-purple-500 text-white px-8 py-4 rounded-full font-bold hover:bg-purple-600 transition-colors inline-block"
          >
            Start Discovering
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="px-8 py-12 max-w-5xl mx-auto">
      <h1 className="text-4xl font-serif text-gray-900 mb-10">Your Cart</h1>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Cart Items List */}
        <div className="w-full lg:w-2/3 flex flex-col gap-6">
          {cart.map((item) => {
            const imageUrl = item.artworkUrl100
              ? item.artworkUrl100.replace("100x100", "150x150")
              : "https://via.placeholder.com/150";
            const price = item.trackPrice ? `$${item.trackPrice}` : "Free";

            return (
              <div key={item.trackId} className="bg-white p-4 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-6 group">
                <img 
                  src={imageUrl} 
                  alt={item.trackName} 
                  className="w-24 h-24 rounded-2xl object-cover"
                />
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-900">{item.trackName}</h3>
                  <p className="text-gray-500 text-sm">{item.artistName}</p>
                  <p className="text-pink-500 font-bold font-serif mt-2">{price}</p>
                </div>
                <button 
                  onClick={() => removeFromCart(item.trackId)}
                  className="w-10 h-10 rounded-full bg-gray-50 text-red-500 flex items-center justify-center hover:bg-red-50 hover:text-red-600 transition-colors mr-4"
                  title="Remove"
                >
                  ✕
                </button>
              </div>
            );
          })}
        </div>

        {/* Checkout Summary */}
        <div className="w-full lg:w-1/3">
          <div className="bg-white p-8 rounded-[40px] shadow-sm border border-gray-100 sticky top-32">
            <h2 className="text-2xl font-serif text-gray-900 mb-6">Order Summary</h2>
            
            <div className="flex justify-between items-center mb-4 text-gray-600">
              <span>Items ({cart.length})</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
            
            <div className="border-t border-gray-100 my-6"></div>
            
            <div className="flex justify-between items-center mb-8">
              <span className="text-lg font-bold text-gray-900">Total</span>
              <span className="text-3xl font-serif font-bold text-gray-900">${totalPrice.toFixed(2)}</span>
            </div>

            <button className="w-full bg-gray-900 text-white py-4 rounded-2xl text-lg font-bold hover:bg-purple-600 hover:shadow-lg hover:shadow-purple-500/30 transition-all duration-300">
              Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}