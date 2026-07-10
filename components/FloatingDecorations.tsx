"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const decorations = [
  {
    src: "/assets/decorations/cloud.png",
    x: "40%",
    y: "20%",
    size: 60,
    animation: "float",
  },
  {
    src: "/assets/decorations/cloud.png",
    x: "85%",
    y: "55%",
    size: 80,
    animation: "float",
  },
  {
    src: "/assets/decorations/rabbit.png",
    x: "5%",
    y: "67%",
    size: 120,
    animation: "float",
  },
  {
    src: "/assets/decorations/cd.png",
    x: "65%",
    y: "65%",
    size: 80,
    animation: "spin",
  },
  {
    src: "/assets/decorations/camera.png",
    x: "59%",
    y: "29%",
    size: 60,
    animation: "float",
  },
  {
    src: "/assets/decorations/heart.png",
    x: "50%",
    y: "4%",
    size: 100,
    animation: "pulse",
  },
  {
    src: "/assets/decorations/star.png",
    x: "32%",
    y: "72%",
    size: 50,
    animation: "float",
  },
  {
    src: "/assets/decorations/sparkle1.png",
    x: "4%",
    y: "58%",
    size: 30,
    animation: "pulse",
  },
  {
    src: "/assets/decorations/sparkle1.png",
    x: "87%",
    y: "30%",
    size: 30,
    animation: "pulse",
  },
  {
    src: "/assets/decorations/cardbig.png",
    x: "5%",
    y: "17%",
    size: 100,
    animation: "float",
  },
  {
    src: "/assets/decorations/cardsmall.png",
    x: "7%",
    y: "87%",
    size: 125,
    animation: "float",
  },
  {
    src: "/assets/decorations/carditem.png",
    x: "70%",
    y: "17%",
    size: 100,
    animation: "float",
  },
];

export default function FloatingDecorations() {
  return (
    <>
      {decorations.map((item, index) => (
        <motion.div
          key={index}
          className="absolute pointer-events-none"
          style={{
            left: item.x,
            top: item.y,
            width: item.size,
          }}
          initial={{
            opacity: 0,
            scale: 0.8,
          }}
          animate={{
            opacity: 1,
            scale:
              item.animation === "pulse"
                ? [1, 1.12, 1]
                : 1,
            y:
              item.animation === "float"
                ? [0, -12, 0]
                : 0,
            rotate:
              item.animation === "spin"
                ? [0, 360]
                : 0,
          }}
          transition={{
            opacity: {
              duration: 0.7,
              delay: 0.15 * index,
            },
            scale: {
              duration: 0.7,
              delay: 0.15 * index,
            },
            y: {
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.15 * index,
            },
            rotate: {
              duration: 20,
              repeat: Infinity,
              ease: "linear",
              delay: 0.15 * index,
            },
          }}
        >
          <Image
            src={item.src}
            alt=""
            width={item.size}
            height={item.size}
            className="w-full h-auto select-none"
          />
        </motion.div>
      ))}
    </>
  );
}