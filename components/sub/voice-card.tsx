"use client";

import { Play, Pause } from "lucide-react";
import type { Voice } from "@/types/voice";
import { useRef, useState, useEffect } from "react";
import Image from "next/image";

// Single-slot rule (mirrors Try-Demo's video guard): at most one voice
// sample plays at a time site-wide.
let activeAudio: HTMLAudioElement | null = null;

interface VoiceCardProps {
  voice: Voice;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
  className?: string;
}

export function VoiceCard({
  voice,
  onMouseEnter,
  onMouseLeave,
  className = "",
}: VoiceCardProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<NodeJS.Timeout>();

  // Pause the sample when the card scrolls out of the marquee window —
  // otherwise audio keeps playing with no visible control to stop it.
  useEffect(() => {
    const el = cardRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) audioRef.current?.pause();
      },
      { threshold: 0.5 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // The Audio object is created lazily on first play so the ~300KB sample
  // MP3 is never prefetched on page load.
  const getAudio = () => {
    if (!audioRef.current) {
      const audio = new Audio(voice.audioUrl);

      audio.addEventListener("loadedmetadata", () => {
        setDuration(audio.duration);
      });
      audio.addEventListener("error", () => {
        console.error("Error loading audio file");
        setIsPlaying(false);
      });
      audio.addEventListener("ended", () => {
        setIsPlaying(false);
        setProgress(0);
        audio.currentTime = 0;
      });
      audio.addEventListener("pause", () => {
        setIsPlaying(false);
      });

      audioRef.current = audio;
    }
    return audioRef.current;
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (progressRef.current) {
        clearInterval(progressRef.current);
      }
      audioRef.current?.pause();
      audioRef.current?.remove();
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;

    if (isPlaying && audio) {
      const updateProgress = () => {
        if (audio.duration) {
          setProgress((audio.currentTime / audio.duration) * 100);
        }
      };
      progressRef.current = setInterval(updateProgress, 100);
    }

    return () => {
      if (progressRef.current) {
        clearInterval(progressRef.current);
      }
    };
  }, [isPlaying]);

  const togglePlay = async () => {
    const audio = getAudio();

    try {
      if (isPlaying) {
        audio.pause();
        setIsPlaying(false);
      } else {
        if (activeAudio && activeAudio !== audio) activeAudio.pause();
        activeAudio = audio;
        await audio.play();
        setIsPlaying(true);
      }
    } catch (error) {
      console.error("Error playing audio:", error);
      setIsPlaying(false);
    }
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  return (
    <div
      ref={cardRef}
      className={`bg-black rounded-lg p-6 min-w-[300px] select-none group border border-orange-500/40 transition duration-300 hover:shadow-[0_0_30px_rgba(249,115,22,0.4)] hover:border-orange-500/40 ${className}`}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <div className="flex items-center gap-4 mb-2">
        <Image
          src={voice.avatarUrl || "/placeholder.svg"}
          alt={`${voice.name} — ${voice.gender} ${voice.accent} ${voice.language} voice avatar`}
          width={48}
          height={48}
          loading="lazy"
          className="w-12 h-12 rounded-full object-cover ring-2 ring-orange-500/20 group-hover:ring-orange-500/40"
        />
        <div className="flex flex-col">
          <p className="text-white text-lg font-medium group-hover:text-white">
            {voice.name}
          </p>
          <span className="text-gray-400 text-sm group-hover:text-white/90">
            {voice.gender}
          </span>
        </div>
      </div>
      <p className="text-gray-400 text-sm mb-4 group-hover:text-white/90">
        {voice.accent} - {voice.language}
      </p>
      <div className="flex items-center gap-3">
        <button
          className="text-orange-600 hover:text-orange-600 transition-colors group-hover:text-white"
          aria-label={isPlaying ? "Pause sample" : "Play sample"}
          onClick={togglePlay}
        >
          {isPlaying ? (
            <Pause className="w-5 h-5" fill="currentColor" />
          ) : (
            <Play className="w-5 h-5" fill="currentColor" />
          )}
        </button>
        <div className="flex-1 h-1 bg-[#333333] rounded-full overflow-hidden">
          {/* scaleX, not width: the 10fps interval stays, but the bar animates
              on the compositor and interpolates smoothly between updates */}
          <div
            className="h-full w-full bg-orange-500 group-hover:bg-orange-400 origin-left rounded-full transition-transform duration-100 ease-linear"
            style={{ transform: `scaleX(${progress / 100})` }}
          />
        </div>
        <span className="text-gray-400 text-xs tabular-nums group-hover:text-white/90 min-w-[40px]">
          {formatTime(isPlaying ? (duration * progress) / 100 : 0)}
        </span>
      </div>
    </div>
  );
}
