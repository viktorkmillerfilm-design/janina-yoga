"use client";
import { useEffect, useRef, useState } from "react";
import { media } from "@/lib/topics";
import { useLang, LanguageProvider } from "./language";

function Player() {
  const track = useRef<HTMLAudioElement>(null);
  const [playing,setPlaying] = useState(false);
  const de = useLang() === "de";
  useEffect(() => {
    const audio = track.current;
    if (audio && sessionStorage.getItem("janina-sound") !== "off") {
      audio.volume = 0.22;
      void audio.play().catch(() => {});
    }
  }, []);
  return <><audio ref={track} src={media("klang.wav")} loop preload="none" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
    <button className="y-sound" aria-pressed={playing} onClick={() => {
      const audio = track.current;
      if (!audio) return;
      if (audio.paused) {
        sessionStorage.setItem("janina-sound", "on");
        void audio.play().catch(() => setPlaying(false));
      } else {
        sessionStorage.setItem("janina-sound", "off");
        audio.pause();
      }
    }}>♫ {de ? "Klang" : "Sound"} {playing ? "●" : "○"}</button></>;
}
export function Ambient() { return <LanguageProvider><Player /></LanguageProvider>; }
