"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import Link from "next/link";

// 1. Array el Filters (Genres)
const GENRES = ["Pop", "Rock", "Hip-Hop", "Jazz", "Classical", "R&B"];

// TypeScript Interface
interface Track {
  trackId: number;
  trackName: string;
  artistName: string;
  artworkUrl100: string;
  trackPrice?: number;
}

export default function Home() {
  const [tracks, setTracks] = useState<Track[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  
  // 2. State 3shan n3rf eh el filter elly mdous 3leh
  const [activeFilter, setActiveFilter] = useState("Pop");

  const fetchMusicData = async (query: string) => {
    setLoading(true);
    try {
      const response = await axios.get("https://itunes.apple.com/search", {
        params: {
          term: query,
          limit: 12,
          media: "music",
        },
      });
      setTracks(response.data.results);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching data: ", error);
      setLoading(false);
    }
  };

  // 3. El Live Search w el Filter by-trigger hena
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      // lw ktabty 7aga f el search bydor beha, lw fadya bydor b el Filter elly t5taryh
      if (searchQuery.trim() === "") {
        fetchMusicData(activeFilter);
      } else {
        fetchMusicData(searchQuery);
      }
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery, activeFilter]); // 7atena activeFilter hena 3shan y-refresh lma tdosi 3la ay zorar

  return (
    <div className="px-8 py-10">
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-6">
        <div>
          <p className="text-purple-500 text-sm font-bold tracking-widest uppercase mb-1">
            Welcome back
          </p>
          <h1 className="text-4xl font-serif text-gray-900">Discover Music</h1>
        </div>

        <div className="relative w-full md:w-1/3">
          <input
            type="text"
            placeholder="Search for albums, artists..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border border-gray-200 px-6 py-4 rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 bg-gray-100 rounded-full w-7 h-7 flex items-center justify-center"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* 4. Filter Buttons (Genres) */}
      <div className="flex gap-3 overflow-x-auto pb-4 mb-8 scrollbar-hide">
        {GENRES.map((genre) => (
          <button
            key={genre}
            onClick={() => {
              setActiveFilter(genre);
              setSearchQuery(""); // bnmsa7 el search lw mktob 3shan el filter yshtghl ndef
            }}
            className={`px-6 py-2.5 rounded-full font-medium transition-all whitespace-nowrap ${
              activeFilter === genre
                ? "bg-gray-900 text-white shadow-md"
                : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50 hover:border-gray-300"
            }`}
          >
            {genre}
          </button>
        ))}
      </div>

      <div className="mb-8 flex justify-between items-end">
        <h2 className="text-2xl font-serif text-gray-900">
          {searchQuery.trim() === "" ? `${activeFilter} Trending` : "Search Results"}
        </h2>
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {tracks.map((track) => {
            const imageUrl = track.artworkUrl100
              ? track.artworkUrl100.replace("100x100", "300x300")
              : "https://via.placeholder.com/300";
            const price = track.trackPrice ? `$${track.trackPrice}` : "Free";

            return (
              <Link
                href={`/product/${track.trackId}`}
                key={track.trackId}
                className="bg-white rounded-3xl p-4 shadow-sm border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="overflow-hidden rounded-2xl mb-4">
                  <img
                    src={imageUrl}
                    alt={track.trackName}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h3 className="font-bold text-gray-900 text-lg truncate">
                  {track.trackName}
                </h3>
                <p className="text-gray-500 text-sm mt-1 truncate">
                  {track.artistName}
                </p>

                <div className="flex justify-between items-center mt-4">
                  <span className="text-xl font-bold font-serif text-gray-900">
                    {price}
                  </span>
                  <button className="bg-purple-500 hover:bg-purple-600 text-white w-10 h-10 rounded-full flex items-center justify-center shadow-md transition-colors">
                    +
                  </button>
                </div>
              </Link>
            );
          })}
        </div>
      )}

      {!loading && tracks.length === 0 && (
        <div className="text-center text-gray-500 mt-20 italic">
          No music found.
        </div>
      )}
    </div>
  );
}