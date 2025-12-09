"use client";

import { useState, useRef, type KeyboardEvent } from "react";
import { Play, Pause, Maximize, Volume2, Volume1, VolumeX, Focus } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

type VideoPlayerProps = {
  src: string;
  poster: string;
};

export function VideoPlayer({ src, poster }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const progressSliderRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isControlsVisible, setIsControlsVisible] = useState(false);
  const [isSliderFocused, setIsSliderFocused] = useState(false);

  const { toast } = useToast();

  const togglePlayPause = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play().catch(console.error);
      } else {
        videoRef.current.pause();
      }
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current && !isNaN(videoRef.current.duration)) {
      setCurrentTime(videoRef.current.currentTime);
      setProgress((videoRef.current.currentTime / videoRef.current.duration) * 100);
    }
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration);
    }
  };

  const handleProgressChange = (value: number[]) => {
    if (videoRef.current && !isNaN(duration)) {
      const newTime = (value[0] / 100) * duration;
      videoRef.current.currentTime = newTime;
      setProgress(value[0]);
    }
  };
  
  const handleVolumeChange = (value: number[]) => {
    if (videoRef.current) {
        const newVolume = value[0];
        videoRef.current.volume = newVolume;
        setVolume(newVolume);
    }
  };

  const seek = (seconds: number) => {
    if (videoRef.current) {
      videoRef.current.currentTime = Math.max(0, Math.min(duration, videoRef.current.currentTime + seconds));
    }
  };
  
  const toggleFullScreen = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else {
      containerRef.current?.requestFullscreen();
    }
  };

  const handleSliderKeyDown = (e: KeyboardEvent) => {
    if (["ArrowLeft", "ArrowRight", " "].includes(e.key)) {
      e.preventDefault();
      if (e.key === "ArrowLeft") seek(-5);
      if (e.key === "ArrowRight") seek(5);
      if (e.key === " ") togglePlayPause();
    }
  };

  const activateKeyboardControls = () => {
    progressSliderRef.current?.focus();
    toast({
      title: "Keyboard Control Activated",
      description: "Use arrow keys to seek and spacebar to play/pause.",
    });
  };

  const formatTime = (timeInSeconds: number) => {
    if (isNaN(timeInSeconds) || timeInSeconds < 0) return "0:00";
    const minutes = Math.floor(timeInSeconds / 60);
    const seconds = Math.floor(timeInSeconds % 60);
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  };

  const VolumeIcon = volume === 0 ? VolumeX : volume < 0.5 ? Volume1 : Volume2;
  
  return (
    <div className="space-y-4">
      <div 
        ref={containerRef} 
        className="relative w-full aspect-video rounded-lg overflow-hidden bg-black group/player shadow-2xl"
        onMouseEnter={() => setIsControlsVisible(true)}
        onMouseLeave={() => setIsControlsVisible(false)}
      >
        <video
          ref={videoRef}
          className="w-full h-full object-cover"
          onClick={togglePlayPause}
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={handleLoadedMetadata}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        >
          <source src={src} type="video/mp4" />
        </video>
        <Image
          src={poster}
          alt="Video poster"
          fill
          className={cn("object-cover transition-opacity duration-500", (isPlaying || currentTime > 0) && "opacity-0 pointer-events-none")}
          data-ai-hint="abstract colorful"
        />
        <div 
          className={cn(
            "absolute inset-0 transition-all duration-300 flex items-center justify-center",
            !isPlaying ? "bg-black/40 opacity-100" : "bg-black/0 opacity-0",
            (isControlsVisible || !isPlaying) && "opacity-100"
          )}
        >
          <Button variant="ghost" size="icon" onClick={togglePlayPause} className="h-20 w-20 text-white hover:bg-white/20 rounded-full">
            {isPlaying ? <Pause className="h-10 w-10" /> : <Play className="h-10 w-10 ml-1" />}
          </Button>
        </div>
        
        <div className={cn(
          "absolute bottom-0 left-0 right-0 p-2 md:p-3 transition-all duration-300 transform",
          isControlsVisible || isPlaying || isSliderFocused ? "opacity-100 translate-y-0" : "opacity-0 translate-y-full"
        )}>
          <div className="bg-black/60 backdrop-blur-md rounded-lg p-2 space-y-2">
            <Slider
              ref={progressSliderRef}
              value={[progress]}
              onValueChange={handleProgressChange}
              onKeyDown={handleSliderKeyDown}
              tabIndex={0}
              onFocus={() => setIsSliderFocused(true)}
              onBlur={() => setIsSliderFocused(false)}
              className={cn(
                "w-full cursor-pointer h-2 [&>span:first-child]:h-full",
                isSliderFocused && "[&>[role=slider]]:shadow-[0_0_0_3px_hsl(var(--accent)/0.5)] [&>[role=slider]]:bg-accent"
              )}
              aria-label="Video progress"
            />
            <div className="flex items-center justify-between text-white text-xs md:text-sm font-medium">
              <div className="flex items-center gap-2 md:gap-3">
                <Button variant="ghost" size="icon" onClick={togglePlayPause} className="text-white hover:bg-white/20">
                  {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
                </Button>
                <div className="flex items-center gap-2 group/volume">
                  <Button variant="ghost" size="icon" className="text-white hover:bg-white/20" onClick={() => setVolume(v => v > 0 ? 0 : 1)}>
                    <VolumeIcon className="h-5 w-5" />
                  </Button>
                  <Slider
                    value={[volume]}
                    max={1}
                    step={0.1}
                    onValueChange={handleVolumeChange}
                    className="w-20 cursor-pointer hidden md:group-hover/volume:block"
                    aria-label="Volume control"
                  />
                </div>
                <span className="font-mono tabular-nums">{formatTime(currentTime)} / {formatTime(duration)}</span>
              </div>
              <Button variant="ghost" size="icon" onClick={toggleFullScreen} className="text-white hover:bg-white/20">
                <Maximize className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
      <Button onClick={activateKeyboardControls} className="w-full md:w-auto font-bold">
        <Focus className="mr-2 h-4 w-4" />
        Activate Keyboard Control
      </Button>
    </div>
  );
}
