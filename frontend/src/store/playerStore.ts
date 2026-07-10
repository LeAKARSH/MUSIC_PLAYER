import { create } from "zustand";
import { persist } from "zustand/middleware";
import { LibraryTrack, View } from "../types";

export type RepeatMode = "off" | "all" | "one";

interface PlayerState {
  currentTrack: LibraryTrack | null;
  isPlaying: boolean;
  progress: number;
  duration: number;
  volume: number;
  queue: LibraryTrack[];
  view: View;
  searchQuery: string;
  isShuffle: boolean;
  repeatMode: RepeatMode;

  setCurrentTrack: (track: LibraryTrack) => void;
  togglePlay: () => void;
  setPlaying: (playing: boolean) => void;
  setProgress: (progress: number) => void;
  setDuration: (duration: number) => void;
  setVolume: (volume: number) => void;
  setQueue: (tracks: LibraryTrack[]) => void;
  addToQueue: (track: LibraryTrack) => void;
  nextTrack: (forceSkip?: boolean) => void;
  prevTrack: () => void;
  setView: (view: View) => void;
  setSearchQuery: (q: string) => void;
  toggleShuffle: () => void;
  toggleRepeat: () => void;
}

export const usePlayerStore = create<PlayerState>()(
  persist(
    (set, get) => ({
      currentTrack: null,
      isPlaying: false,
      progress: 0,
      duration: 0,
      volume: 0.7,
      queue: [],
      view: "search",
      searchQuery: "",
      isShuffle: false,
      repeatMode: "off",

      setCurrentTrack: (track) => set({ currentTrack: track, isPlaying: true }),
      togglePlay: () => set((s) => ({ isPlaying: !s.isPlaying })),
      setPlaying: (playing) => set({ isPlaying: playing }),
      setProgress: (progress) => set({ progress }),
      setDuration: (duration) => set({ duration }),
      setVolume: (volume) => set({ volume }),
      setQueue: (tracks) => set({ queue: tracks }),
      addToQueue: (track) => set((s) => ({ queue: [...s.queue, track] })),
      
      toggleShuffle: () => set((s) => ({ isShuffle: !s.isShuffle })),
      toggleRepeat: () => set((s) => {
        const nextMode = { off: "all", all: "one", one: "off" } as const;
        return { repeatMode: nextMode[s.repeatMode] };
      }),

      nextTrack: (forceSkip = false) => {
        const { queue, currentTrack, isShuffle, repeatMode } = get();
        if (!currentTrack || queue.length === 0) return;

        if (repeatMode === "one" && !forceSkip) {
          // If we want to repeat one, and it's an automatic transition, the Player component handles audio seek.
          // We don't change the currentTrack here.
          return;
        }

        if (isShuffle) {
          const randomIndex = Math.floor(Math.random() * queue.length);
          set({ currentTrack: queue[randomIndex], isPlaying: true });
          return;
        }

        const idx = queue.findIndex((t) => t.streamUrl === currentTrack.streamUrl);
        if (idx === queue.length - 1 && repeatMode === "off") {
          set({ isPlaying: false, progress: 0 }); // Stop at end
          return;
        }
        
        const next = queue[(idx + 1) % queue.length];
        set({ currentTrack: next, isPlaying: true });
      },

      prevTrack: () => {
        const { queue, currentTrack, progress } = get();
        if (!currentTrack || queue.length === 0) return;

        // If played for more than 3s, restart the track (handled by Player seeking to 0, or we trigger it via state)
        // Here we just go to previous track. Player logic handles the 3s rule.
        const idx = queue.findIndex((t) => t.streamUrl === currentTrack.streamUrl);
        const prev = queue[(idx - 1 + queue.length) % queue.length];
        set({ currentTrack: prev, isPlaying: true });
      },

      setView: (view) => set({ view }),
      setSearchQuery: (q) => set({ searchQuery: q }),
    }),
    {
      name: "spotify-clone-storage",
      partialize: (state) => ({
        volume: state.volume,
        isShuffle: state.isShuffle,
        repeatMode: state.repeatMode,
      }),
    }
  )
);
