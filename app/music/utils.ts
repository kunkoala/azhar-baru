import { Track } from "@/components/music-player";

// Audio files live in public/music/. Add `cover` only when the image exists.
export const tracks: Track[] = [
  {
    id: "1",
    title: "Adventure Time",
    artist: "Azhar Rahadian",
    src: "/music/adventure_time_more.wav",
    duration: "5:05",
  },
];

export function getTracks(): Track[] {
  return tracks;
}

export function getTrack(id: string): Track | undefined {
  return tracks.find((track) => track.id === id);
}
