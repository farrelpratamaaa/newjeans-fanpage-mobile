"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useState } from "react";

import PixelButton from "./PixelButton";
import TransitionScreen from "./TransitionScreen";

export default function Hero() {
  const router = useRouter();
  const [transitioning, setTransitioning] = useState(false);

  const handleStart = () => {
    setTransitioning(true);

    setTimeout(() => {
      router.push("/archive");
    }, 1500);
  };

  return (
    <>
      <TransitionScreen show={transitioning} />

      <section className="flex flex-1 flex-col items-center justify-center px-6 text-center">

        <motion.h1
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="
            text-5xl
            sm:text-6xl
            md:text-7xl
            lg:text-8xl
            xl:text-9xl

            font-black
            tracking-tight
            text-white
            drop-shadow-2xl
          "
        >
          NewJeans
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: 0.4,
            duration: 0.8,
          }}
          className="
            mt-6
            text-sm
            sm:text-base

            uppercase
            tracking-[2px]

            text-white/80
          "
        >
          Enter the World of NewJeans
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.8,
            duration: 0.6,
          }}
          className="mt-8"
        >
          <PixelButton onClick={handleStart}>
            PRESS START
          </PixelButton>
        </motion.div>

      </section>
    </>
  );
}