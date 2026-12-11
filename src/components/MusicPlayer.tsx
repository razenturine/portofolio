"use client";

import {
  Music,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { useAudio } from "@/components/AudioProvider";

function Equalizer({ active }: { active: boolean }) {
  const heights = ["h-2.5", "h-4", "h-3", "h-3.5"];
  return (
    <span aria-hidden="true" className="flex h-4 items-end gap-0.5">
      {heights.map((h, i) => (
        <span
          key={i}
          className={`w-1 bg-ice ${h} ${active ? `eq-bar eq-bar-${i + 1}` : "opacity-50"}`}
        />
      ))}
    </span>
  );
}

export default function MusicPlayer() {
  const {
    tracks,
    trackIndex,
    currentTrack,
    playing,
    muted,
    volume,
    panelOpen,
    setPanelOpen,
    togglePlay,
    toggleMute,
    nextTrack,
    prevTrack,
    selectTrack,
    setVolume,
  } = useAudio();

  const eqActive = playing && !muted;

  return (
    <div className="fixed bottom-3 left-4 z-40 md:bottom-5 md:left-10">
      {/* Expanded tracklist / audio drawer (opened via Music menu item or mobile button) */}
      {panelOpen && (
        <div
          role="dialog"
          aria-label="Music player"
          className="mb-3 w-[calc(100vw-2rem)] max-w-sm border-l-4 border-ice bg-navy p-4 text-ivory"
        >
          <div className="flex items-center justify-between border-b border-void pb-3">
            <div className="flex items-center gap-2">
              <Equalizer active={eqActive} />
              <span className="menu-label text-sm tracking-wider text-ice">
                SOUNDTRACK
              </span>
            </div>
            <button
              type="button"
              onClick={() => setPanelOpen(false)}
              aria-label="Close music panel"
              className="p-1 text-mute hover:text-ivory"
            >
              <X size={18} />
            </button>
          </div>

          <div className="mt-3 space-y-1.5">
            {tracks.map((t, idx) => {
              const selected = idx === trackIndex;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => selectTrack(idx)}
                  className={`flex w-full items-center justify-between px-3 py-2 text-left text-sm ${
                    selected
                      ? "bg-ivory font-bold text-void"
                      : "bg-void text-ivory hover:bg-blue/30"
                  }`}
                >
                  <span className="truncate">
                    {selected && <span className="mr-2 text-blue">&#9654;</span>}
                    {t.title}
                  </span>
                  <span className={`ml-2 shrink-0 text-xs ${selected ? "text-navy" : "text-mute"}`}>
                    {t.artist}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex items-center justify-between gap-3 border-t border-void pt-3">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={prevTrack}
                aria-label="Previous track"
                className="bg-void p-2 text-ivory hover:text-ice"
              >
                <SkipBack size={16} />
              </button>
              <button
                type="button"
                onClick={togglePlay}
                aria-label={playing ? "Pause music" : "Play music"}
                className="bg-ivory p-2 text-void hover:bg-ice"
              >
                {playing ? <Pause size={16} /> : <Play size={16} />}
              </button>
              <button
                type="button"
                onClick={nextTrack}
                aria-label="Next track"
                className="bg-void p-2 text-ivory hover:text-ice"
              >
                <SkipForward size={16} />
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleMute}
                aria-label={muted ? "Unmute audio" : "Mute audio"}
                className="p-1 text-ivory hover:text-ice"
              >
                {muted || volume === 0 ? <VolumeX size={16} /> : <Volume2 size={16} />}
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={muted ? 0 : volume}
                aria-label="Volume"
                onChange={(e) => setVolume(Number(e.target.value))}
                className="h-1.5 w-20 accent-ice"
              />
            </div>
          </div>
        </div>
      )}

      {/* Mobile compact toggle button */}
      <button
        type="button"
        onClick={() => setPanelOpen(!panelOpen)}
        aria-label={panelOpen ? "Close music player" : "Open music player"}
        aria-expanded={panelOpen}
        className="flex items-center gap-2 border-l-4 border-ice bg-navy px-3 py-2 text-xs font-bold text-ivory md:hidden"
      >
        <Music size={15} className="text-ice" />
        <Equalizer active={eqActive} />
        <span className="max-w-[7.5rem] truncate">{currentTrack.title}</span>
      </button>

      {/* Desktop compact widget */}
      <div className="hidden items-center gap-3 border-l-4 border-ice bg-navy px-3 py-2 text-xs text-ivory md:flex">
        <button
          type="button"
          onClick={() => setPanelOpen(!panelOpen)}
          className="flex items-center gap-2 text-left hover:text-ice"
          aria-label="Toggle track list"
          aria-expanded={panelOpen}
        >
          <Equalizer active={eqActive} />
          <span className="max-w-[9.5rem] truncate font-bold">{currentTrack.title}</span>
        </button>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={prevTrack}
            aria-label="Previous track"
            className="p-1 text-mute hover:text-ivory"
          >
            <SkipBack size={14} />
          </button>
          <button
            type="button"
            onClick={togglePlay}
            aria-label={playing ? "Pause music" : "Play music"}
            className="bg-ivory p-1 text-void hover:bg-ice"
          >
            {playing ? <Pause size={14} /> : <Play size={14} />}
          </button>
          <button
            type="button"
            onClick={nextTrack}
            aria-label="Next track"
            className="p-1 text-mute hover:text-ivory"
          >
            <SkipForward size={14} />
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? "Unmute audio" : "Mute audio"}
            className="p-1 text-mute hover:text-ivory"
          >
            {muted || volume === 0 ? <VolumeX size={14} /> : <Volume2 size={14} />}
          </button>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={muted ? 0 : volume}
            aria-label="Volume"
            onChange={(e) => setVolume(Number(e.target.value))}
            className="h-1 w-14 accent-ice"
          />
        </div>
      </div>
    </div>
  );
}
