"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import Header from "./Header";
import MusicPlayer from "./MusicPlayer";
import MemberCarousel from "./MemberCarousel";

import { Member } from "@/data/members";

interface MemberPageProps {
  member: Member;
}

export default function MemberPage({
  member,
}: MemberPageProps) {
  return (
    <main className="relative min-h-screen overflow-hidden">

      {/* Background */}
      <Image
        src="/assets/images/member.jpg"
        alt="Background"
        fill
        priority
        className="object-cover"
      />

      {/* Left Glow */}
      <div
        className="
          absolute
          -left-44
          top-0
          h-[750px]
          w-[750px]
          rounded-full
          blur-[180px]
          opacity-90
        "
        style={{
          background: member.glow,
        }}
      />

      {/* Right Glow */}
      <div
        className="
          absolute
          right-[-150px]
          bottom-[-100px]
          h-[550px]
          w-[550px]
          rounded-full
          blur-[180px]
          opacity-70
        "
        style={{
          background: member.glow,
        }}
      />

      {/* Overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            linear-gradient(
              135deg,
              rgba(37,99,235,.55),
              rgba(59,130,246,.45),
              rgba(96,165,250,.35)
            )
          `,
          backdropFilter: "blur(6px)",
        }}
      />

      <div className="relative z-10 min-h-screen">

        <Header />

        <section
          className="
            px-5
            sm:px-8
            lg:px-12

            pt-28
            lg:pt-36

            pb-24
          "
        >

          <div
            className="
              grid
              grid-cols-1
              xl:grid-cols-12

              gap-12
              items-center
            "
          >

            {/* LEFT SIDE */}

            <motion.div
              initial={{
                opacity: 0,
                x: -60,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              transition={{
                duration: .8,
              }}
              className="
                xl:col-span-4

                flex
                flex-col
                items-center
                justify-center

                relative
              "
            >

              {/* Glow */}
              <div
                className="
                  absolute

                  h-[280px]
                  w-[280px]

                  sm:h-[420px]
                  sm:w-[420px]

                  lg:h-[620px]
                  lg:w-[620px]

                  rounded-full
                  blur-[180px]
                  opacity-90
                "
                style={{
                  background: member.glow,
                }}
              />

              <Image
                src={member.image}
                alt={member.name}
                width={470}
                height={760}
                priority
                className="
                  relative
                  z-10

                  w-[220px]
                  sm:w-[300px]
                  md:w-[360px]
                  lg:w-[420px]

                  h-auto

                  float
                  select-none

                  drop-shadow-[0_20px_45px_rgba(0,0,0,.25)]
                "
              />

              <h1
                className="
                  mt-6

                  text-3xl
                  sm:text-5xl
                  lg:text-6xl

                  font-black

                  tracking-[8px]
                  lg:tracking-[12px]

                  text-white

                  text-center

                  drop-shadow-lg
                "
              >
                {member.stageName}
              </h1>

            </motion.div>

            {/* RIGHT SIDE */}

            <motion.div
              initial={{
                opacity: 0,
                x: 60,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              transition={{
                duration: .8,
                delay: .2,
              }}
              className="
                xl:col-span-8
              "
            >

              {/* Story Card */}

              <div
                className="
                  rounded-[36px]

                  border
                  border-blue-200/40

                  backdrop-blur-2xl

                  p-6
                  sm:p-8
                  lg:p-10

                  shadow-[0_0_70px_rgba(170,210,255,.30)]
                "
                style={{
                  background: "rgba(230,242,255,.18)",
                }}
              >

                <p
                  className="
                    uppercase

                    tracking-[4px]

                    text-white/70

                    text-xs
                    sm:text-sm
                  "
                >
                  Introduction
                </p>

                <h2
                  className="
                    mt-3

                    text-3xl
                    sm:text-4xl
                    lg:text-5xl

                    font-bold

                    text-white
                  "
                >
                  About {member.name}
                </h2>

                <p
                  className="
                    mt-6

                    text-sm
                    sm:text-base
                    lg:text-lg

                    leading-8
                    lg:leading-10

                    text-white/90
                  "
                >
                  {member.introduction}
                </p>

              </div>

              <div className="mt-8 lg:mt-10">
                <MemberCarousel
                  images={member.gallery}
                  color={member.color}
                />
              </div>

            </motion.div>

          </div>

        </section>

        <MusicPlayer
          title={member.name}
          artist="NewJeans"
          music={member.music}
        />

      </div>

    </main>
  );
}