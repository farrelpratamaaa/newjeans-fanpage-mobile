"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

interface ArchiveCardProps {
  title: string;
  images: string[];
  story: string;
  delay?: number;
}

export default function ArchiveCard({
  title,
  images,
  story,
  delay = 0,
}: ArchiveCardProps) {
  const [current, setCurrent] = useState(0);

  const nextImage = () => {
    setCurrent((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrent((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );
  };

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 40,
        scale: 0.95,
      }}
      animate={{
        opacity: 1,
        y: 0,
        scale: 1,
      }}
      transition={{
        duration: 0.7,
        delay,
        ease: "easeOut",
      }}
      whileHover={{
        y: -8,
        scale: 1.02,
      }}
      className="
      rounded-3xl
      border
      border-white/20
      bg-white/10
      backdrop-blur-xl
      p-5

      shadow-xl

      hover:border-blue-300/60
      hover:shadow-[0_0_40px_rgba(96,165,250,.45)]

      transition-all
      duration-300
      "
    >
      {/* Title */}
      <h2 className="text-center text-white text-xl font-bold tracking-[3px]">
        {title}
      </h2>

      {/* Image */}
      <div className="relative mt-5 aspect-[3/4] overflow-hidden rounded-2xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.35 }}
            className="absolute inset-0"
          >
            <Image
              src={images[current]}
              alt={title}
              fill
              className="
              object-cover
              transition-transform
              duration-500
              hover:scale-110
              "
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Controls */}
      <div className="mt-5 flex items-center justify-between gap-3">

        <button
          onClick={prevImage}
          className="
          h-11
          w-11
          rounded-full
          bg-white/10
          text-white
          transition-all
          duration-300
          hover:bg-blue-500
          hover:scale-110
          "
        >
          <FaChevronLeft className="mx-auto" />
        </button>

        {/* Dots */}
        <div className="flex items-center gap-2">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`
                h-2.5
                rounded-full
                transition-all
                duration-300

                ${
                  current === index
                    ? "w-6 bg-white"
                    : "w-2.5 bg-white/35 hover:bg-white/60"
                }
              `}
            />
          ))}
        </div>

        <button
          onClick={nextImage}
          className="
          h-11
          w-11
          rounded-full
          bg-white/10
          text-white
          transition-all
          duration-300
          hover:bg-blue-500
          hover:scale-110
          "
        >
          <FaChevronRight className="mx-auto" />
        </button>

      </div>

      {/* Story */}
      <p className="mt-5 text-sm leading-7 text-white/80 text-left">
        {story}
      </p>

    </motion.div>
  );
}