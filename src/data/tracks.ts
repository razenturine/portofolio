export type Track = {
  id: string;
  title: string;
  artist: string;
  src: string;
};

export const tracks: Track[] = [
  {
    id: "moonlight-protocol",
    title: "Moonlight Protocol",
    artist: "Razzan Synth Lab",
    src: "/audio/track-1.mp3",
  },
  {
    id: "midnight-terminal",
    title: "Midnight Terminal",
    artist: "Razzan Synth Lab",
    src: "/audio/track-2.mp3",
  },
  {
    id: "velvet-pulse",
    title: "Velvet Pulse",
    artist: "Razzan Synth Lab",
    src: "/audio/track-3.mp3",
  },
];
