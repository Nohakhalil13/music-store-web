"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import axios from "axios";
import { useCartStore } from '@/src/store/cartStore'

interface Track {
  trackId: number;
  trackName: string;
  artistName: string;
  artworkUrl100: string;
  trackPrice?: number;
  primaryGenreName: string;
  releaseDate: string;
}

export default function ProductPage() {
  const params = useParams();
  const router = useRouter();
  
  const id = params.id as string; 
  
  const [track, setTrack] = useState<Track | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const addToCart = useCartStore((state) => state.addToCart);

  useEffect(() => {
    const fetchTrackDetail = async () => {
      try {
        const response = await axios.get("https://itunes.apple.com/lookup", {
          params: { id: id },
        });
        setTrack(response.data.results[0]);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching track: ", error);
        setLoading(false);
      }
    };

    if (id) {
      fetchTrackDetail();
    }
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[70vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
      </div>
    );
  }

  if (!track) {
    return <div className="text-center mt-20 text-xl text-gray-500">Track not found!</div>;
  }

  

  const imageUrl = track.artworkUrl100
    ? track.artworkUrl100.replace("100x100", "600x600")
    : "https://via.placeholder.com/600";
  const price = track.trackPrice ? `$${track.trackPrice}` : "Free";

  return (
    <div className="px-8 py-10 max-w-5xl mx-auto">
      <button 
        onClick={() => router.back()}
        className="mb-8 text-purple-500 font-bold hover:text-purple-700 flex items-center gap-2 transition-colors"
      >
        <span>←</span> Back to Discover
      </button>

      <div className="bg-white rounded-[40px] p-8 md:p-12 shadow-sm border border-gray-100 flex flex-col md:flex-row gap-12 items-center md:items-start">
        
        <div className="w-full md:w-1/2 flex justify-center">
          <img 
            src={imageUrl} 
            alt={track.trackName} 
            className="w-full max-w-md rounded-3xl shadow-2xl shadow-purple-500/20 object-cover"
          />
        </div>

        <div className="w-full md:w-1/2 flex flex-col justify-center">
          <div className="flex justify-between items-start gap-4 mb-2">
            <h1 className="text-4xl md:text-5xl font-serif text-gray-900 leading-tight">
              {track.trackName}
            </h1>
          </div>
          
          <p className="text-2xl text-gray-500 mb-6">{track.artistName}</p>
          
          <div className="flex items-center gap-4 mb-10">
            <span className="bg-gray-100 text-gray-600 px-4 py-1.5 rounded-full text-sm font-medium">
              {track.primaryGenreName}
            </span>
            <span className="text-gray-400 text-sm">
              {new Date(track.releaseDate).getFullYear()}
            </span>
          </div>

          <div className="text-4xl font-serif font-bold text-pink-500 mb-10">
            {price}
          </div>

          <div className="bg-gray-50 rounded-2xl p-4 flex items-center gap-4 mb-10">
            <button className="bg-purple-500 w-12 h-12 rounded-full flex items-center justify-center text-white hover:bg-purple-600 transition-colors shadow-md">
              ▶
            </button>
            <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
              <div className="w-2/5 h-full bg-pink-500 rounded-full"></div>
            </div>
            <span className="text-sm font-bold text-gray-500">0:30</span>
          </div>

          <button 
            onClick={() => {
              addToCart(track);
              alert(`Added ${track.trackName} to cart! 🎵`);
            }}
            className="w-full bg-gray-900 text-white py-5 rounded-2xl text-xl font-bold hover:bg-purple-600 hover:shadow-lg hover:shadow-purple-500/30 transition-all duration-300"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}