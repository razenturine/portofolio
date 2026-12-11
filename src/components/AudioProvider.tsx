"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { tracks, type Track } from "@/data/tracks";
import { setSfxMuted, unlockSfxAudio } from "@/lib/sfx";

const STORAGE_KEY = "razzan-audio-prefs-v1";

type AudioContextValue = {
  tracks: Track[];
  trackIndex: number;
  currentTrack: Track;
  playing: boolean;
  muted: boolean;
  volume: number;
  panelOpen: boolean;
  setPanelOpen: (open: boolean) => void;
  startFromGesture: () => void;
  togglePlay: () => void;
  toggleMute: () => void;
  nextTrack: () => void;
  prevTrack: () => void;
  selectTrack: (index: number) => void;
  setVolume: (vol: number) => void;
};

const AudioCtx = createContext<AudioContextValue | null>(null);

function loadPrefs(): { trackIndex: number; volume: number; muted: boolean } {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { trackIndex: 0, volume: 0.4, muted: false };
    const parsed = JSON.parse(raw) as Partial<{
      trackIndex: number;
      volume: number;
      muted: boolean;
    }>;
    const idx =
      typeof parsed.trackIndex === "number" &&
      parsed.trackIndex >= 0 &&
      parsed.trackIndex < tracks.length
        ? parsed.trackIndex
        : 0;
    const vol =
      typeof parsed.volume === "number" && parsed.volume >= 0 && parsed.volume <= 1
        ? parsed.volume
        : 0.4;
    const muted = typeof parsed.muted === "boolean" ? parsed.muted : false;
    return { trackIndex: idx, volume: vol, muted };
  } catch {
    return { trackIndex: 0, volume: 0.4, muted: false };
  }
}

function savePrefs(trackIndex: number, volume: number, muted: boolean) {
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ trackIndex, volume, muted })
    );
  } catch {}
}

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRafRef = useRef<number | null>(null);
  const wasPlayingOnHideRef = useRef(false);

  const [trackIndex, setTrackIndex] = useState(0);
  const [volume, setVolumeState] = useState(0.4);
  const [muted, setMutedState] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const prefs = loadPrefs();
    setTrackIndex(prefs.trackIndex);
    setVolumeState(prefs.volume);
    setMutedState(prefs.muted);
    setSfxMuted(prefs.muted);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    savePrefs(trackIndex, volume, muted);
  }, [hydrated, trackIndex, volume, muted]);

  useEffect(() => {
    setSfxMuted(muted);
    const el = audioRef.current;
    if (el) {
      el.muted = muted;
    }
  }, [muted]);

  useEffect(() => {
    const el = audioRef.current;
    if (el && fadeRafRef.current === null) {
      el.volume = volume;
    }
  }, [volume]);

  const cancelFade = useCallback(() => {
    if (fadeRafRef.current !== null) {
      cancelAnimationFrame(fadeRafRef.current);
      fadeRafRef.current = null;
    }
  }, []);

  const animateVolume = useCallback(
    (from: number, to: number, durationMs: number, onDone?: () => void) => {
      cancelFade();
      const el = audioRef.current;
      if (!el) {
        onDone?.();
        return;
      }
      const start = performance.now();
      const step = (now: number) => {
        const progress = Math.min(1, (now - start) / durationMs);
        el.volume = Math.max(0, Math.min(1, from + (to - from) * progress));
        if (progress < 1) {
          fadeRafRef.current = requestAnimationFrame(step);
        } else {
          fadeRafRef.current = null;
          onDone?.();
        }
      };
      fadeRafRef.current = requestAnimationFrame(step);
    },
    [cancelFade]
  );

  const switchToTrack = useCallback(
    (nextIdx: number, shouldPlay: boolean) => {
      const normalized = ((nextIdx % tracks.length) + tracks.length) % tracks.length;
      const el = audioRef.current;
      setTrackIndex(normalized);
      if (!el) return;

      const targetSrc = tracks[normalized].src;
      const startVol = el.paused ? 0 : el.volume;

      if (!el.paused && shouldPlay) {
        // 400ms crossfade: 200ms fade out -> swap src -> 200ms fade in
        animateVolume(startVol, 0, 200, () => {
          el.src = targetSrc;
          el.load();
          el.muted = muted;
          void el
            .play()
            .then(() => {
              setPlaying(true);
              animateVolume(0, volume, 200);
            })
            .catch(() => {
              setPlaying(false);
            });
        });
      } else {
        el.src = targetSrc;
        el.load();
        el.muted = muted;
        el.volume = volume;
        if (shouldPlay) {
          void el
            .play()
            .then(() => setPlaying(true))
            .catch(() => setPlaying(false));
        } else {
          el.pause();
          setPlaying(false);
        }
      }
    },
    [animateVolume, muted, volume]
  );

  const startFromGesture = useCallback(() => {
    unlockSfxAudio();
    const el = audioRef.current;
    if (!el) return;
    if (!el.src) {
      el.src = tracks[trackIndex].src;
      el.load();
    }
    el.muted = muted;
    el.volume = 0;
    void el
      .play()
      .then(() => {
        setPlaying(true);
        animateVolume(0, volume, 250);
      })
      .catch(() => {
        setPlaying(false);
      });
  }, [animateVolume, muted, trackIndex, volume]);

  const togglePlay = useCallback(() => {
    unlockSfxAudio();
    const el = audioRef.current;
    if (!el) return;
    if (!el.src) {
      el.src = tracks[trackIndex].src;
      el.load();
    }
    if (playing) {
      el.pause();
      setPlaying(false);
    } else {
      if (muted) setMutedState(false);
      el.muted = false;
      el.volume = volume;
      void el
        .play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    }
  }, [muted, playing, trackIndex, volume]);

  const toggleMute = useCallback(() => {
    unlockSfxAudio();
    setMutedState((prev) => !prev);
  }, []);

  const nextTrack = useCallback(() => {
    unlockSfxAudio();
    switchToTrack(trackIndex + 1, playing);
  }, [playing, switchToTrack, trackIndex]);

  const prevTrack = useCallback(() => {
    unlockSfxAudio();
    switchToTrack(trackIndex - 1, playing);
  }, [playing, switchToTrack, trackIndex]);

  const selectTrack = useCallback(
    (index: number) => {
      unlockSfxAudio();
      switchToTrack(index, true);
    },
    [switchToTrack]
  );

  const setVolume = useCallback(
    (vol: number) => {
      const clamped = Math.max(0, Math.min(1, vol));
      cancelFade();
      setVolumeState(clamped);
      if (audioRef.current) {
        audioRef.current.volume = clamped;
      }
      if (clamped > 0 && muted) {
        setMutedState(false);
      }
    },
    [cancelFade, muted]
  );

  // Pause audio when tab is hidden, resume when visible if it was playing
  useEffect(() => {
    const onVisibility = () => {
      const el = audioRef.current;
      if (!el) return;
      if (document.hidden) {
        wasPlayingOnHideRef.current = !el.paused;
        if (!el.paused) {
          el.pause();
          setPlaying(false);
        }
      } else if (wasPlayingOnHideRef.current) {
        wasPlayingOnHideRef.current = false;
        void el
          .play()
          .then(() => setPlaying(true))
          .catch(() => setPlaying(false));
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  // Global keyboard shortcuts: M (music play/mute toggle), N (next track)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.altKey || e.metaKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }
      const key = e.key.toLowerCase();
      if (key === "m") {
        e.preventDefault();
        if (!playing) {
          togglePlay();
        } else {
          toggleMute();
        }
      } else if (key === "n") {
        e.preventDefault();
        nextTrack();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [nextTrack, playing, toggleMute, togglePlay]);

  return (
    <AudioCtx.Provider
      value={{
        tracks,
        trackIndex,
        currentTrack: tracks[trackIndex],
        playing,
        muted,
        volume,
        panelOpen,
        setPanelOpen,
        startFromGesture,
        togglePlay,
        toggleMute,
        nextTrack,
        prevTrack,
        selectTrack,
        setVolume,
      }}
    >
      <audio
        ref={audioRef}
        preload="none"
        onEnded={() => switchToTrack(trackIndex + 1, true)}
      />
      {children}
    </AudioCtx.Provider>
  );
}

export function useAudio(): AudioContextValue {
  const ctx = useContext(AudioCtx);
  if (!ctx) throw new Error("useAudio must be used inside AudioProvider");
  return ctx;
}
