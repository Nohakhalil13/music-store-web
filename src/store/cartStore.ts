import { create } from 'zustand';

export interface Track {
  trackId: number;
  trackName: string;
  artistName: string;
  artworkUrl100: string;
  trackPrice?: number;
  primaryGenreName: string;
  releaseDate: string;
}

interface CartStore {
  cart: Track[];
  addToCart: (track: Track) => void;
  removeFromCart: (trackId: number) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartStore>((set) => ({
  cart: [],
  
  addToCart: (track) => set((state) => {
    // Nshof lw el o8neya mwgoda aslan 3shan mndfhash marten
    const exists = state.cart.find((item) => item.trackId === track.trackId);
    if (exists) return state;
    
    return { cart: [...state.cart, track] };
  }),

  removeFromCart: (trackId) => set((state) => ({
    cart: state.cart.filter((item) => item.trackId !== trackId)
  })),

  clearCart: () => set({ cart: [] }),
}));