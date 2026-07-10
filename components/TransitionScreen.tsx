"use client";

import { AnimatePresence, motion } from "framer-motion";

interface TransitionScreenProps {
  show: boolean;
}

export default function TransitionScreen({
  show,
}: TransitionScreenProps) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="
            fixed
            inset-0
            z-[9999]

            flex
            flex-col
            items-center
            justify-center

            bg-[#081A53]
          "
        >
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="
              text-white
              text-6xl
              md:text-8xl
              font-black
              tracking-tight
            "
          >
            NewJeans
          </motion.h1>

          <p className="mt-9 text-white/70 tracking-[5px] uppercase text-sm">
            Entering Archive...
          </p>

          <div className="mt-8 w-60 h-[3px] overflow-hidden rounded-full bg-white/20">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{
                duration: 1.3,
                ease: "easeInOut",
              }}
              className="h-full bg-blue-400"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}