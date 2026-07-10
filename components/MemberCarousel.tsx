"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

interface MemberCarouselProps {
  images: string[];
  color: string;
}

export default function MemberCarousel({
  images,
  color,
}: MemberCarouselProps) {
  const [current, setCurrent] = useState(0);

  const next = () => {
    setCurrent((prev) => (prev + 1) % images.length);
  };

  const prev = () => {
    setCurrent((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );
  };

  return (
    <div
      className="
      rounded-[32px]
      border
      border-white/20
      bg-white/10
      backdrop-blur-xl
      p-8
      shadow-xl
      "
    >
      {/* Header */}
      <div className="flex items-center justify-between">

        <div>
          <p className="text-white/60 uppercase tracking-[4px] text-xs">
            Gallery
          </p>

          <h3 className="mt-2 text-2xl font-bold text-white">
            Moments
          </h3>
        </div>

        <div className="flex gap-3">

          <button
            onClick={prev}
            className="
            h-11
            w-11
            rounded-full
            bg-white/10
            text-white
            transition-all
            duration-300
            hover:scale-110
            "
          >
            <FaChevronLeft className="mx-auto" />
          </button>

          <button
            onClick={next}
            className="
            h-11
            w-11
            rounded-full
            text-white
            transition-all
            duration-300
            hover:scale-110
            "
            style={{
              background: color,
            }}
          >
            <FaChevronRight className="mx-auto" />
          </button>

        </div>

      </div>

      {/* Image */}

      <div className="relative mt-8 aspect-[3/4] overflow-hidden rounded-[28px]">

        <AnimatePresence mode="wait">

          <motion.div
            key={current}
            initial={{
              opacity: 0,
              x: 40,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            exit={{
              opacity: 0,
              x: -40,
            }}
            transition={{
              duration: .35,
            }}
            className="absolute inset-0"
          >
            <Image
              src={images[current]}
              alt=""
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

      {/* Indicator */}

      <div className="mt-8 flex justify-center gap-3">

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
                  ? "w-8 bg-white"
                  : "w-2.5 bg-white/30 hover:bg-white/60"
              }
            `}
          />

        ))}

      </div>

    </div>
  );
}