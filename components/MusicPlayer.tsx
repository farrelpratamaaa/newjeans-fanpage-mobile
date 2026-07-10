"use client";

import { FaPlay, FaPause } from "react-icons/fa";
import { useRef, useState } from "react";
import { motion } from "framer-motion";

interface MusicPlayerProps {
  title: string;
  artist: string;
  music: string;
}

export default function MusicPlayer({
  title,
  artist,
  music,
}: MusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  const toggleMusic = () => {
    if (!audioRef.current) return;

    if (playing) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }

    setPlaying(!playing);
  };

  return (
    <>
      <audio
        ref={audioRef}
        src={music}
        loop
      />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          delay: 1.2,
          duration: 0.8,
          ease: "easeOut",
        }}
        className="
fixed

bottom-4
right-4

sm:bottom-6
sm:right-6

lg:bottom-8
lg:right-8

z-50

w-[180px]
sm:w-[210px]
lg:w-auto

rounded-3xl

border
border-white/20

bg-white/10

backdrop-blur-xl

px-4
sm:px-5
lg:px-6

py-4
sm:py-5

shadow-[0_0_35px_rgba(59,130,246,.25)]
"
      >
        <p className="text-xs tracking-[4px] uppercase text-white/60">
          Now Playing
        </p>

        <h2 className="
mt-2

text-lg
sm:text-xl

font-semibold
text-white
">
          {title}
        </h2>

        <p className="
text-xs
sm:text-sm
text-white/60
">
          {artist}
        </p>

        <div className="mt-5 flex items-center justify-between gap-6">

          <button
            onClick={toggleMusic}
            className="
h-11
w-11

sm:h-12
sm:w-12

lg:h-14
lg:w-14

rounded-full

bg-blue-500

text-white

flex
items-center
justify-center

transition-all
duration-300

hover:scale-110
hover:bg-blue-400
"
          >
            {playing ? <FaPause /> : <FaPlay />}
          </button>

          <span className="
text-[10px]
sm:text-xs
lg:text-sm

tracking-[2px]
lg:tracking-[3px]

uppercase

text-white/70
">
            hi bunnies!!!
          </span>

        </div>
      </motion.div>
    </>
  );
}