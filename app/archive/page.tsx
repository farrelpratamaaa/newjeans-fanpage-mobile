import Header from "@/components/Header";
import MusicPlayer from "@/components/MusicPlayer";
import ArchiveCard from "@/components/ArchiveCard";
import Image from "next/image";

export default function ArchivePage() {
  return (
    <main className="relative min-h-screen overflow-hidden">

      {/* Background */}
      <Image
        src="/assets/images/archive.jpg"
        alt="Background"
        fill
        priority
        className="object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-[#1d4ed8]/40 backdrop-blur-[2px]" />

      {/* Content */}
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
    lg:pb-32
  "
        >

          {/* Title */}
          <div className="text-center">

            <h1
  className="
    text-4xl
    sm:text-5xl
    lg:text-6xl

    font-black
    text-white
    text-center
  "
>
              EXPLORE MEMORIES
            </h1>

            <p
  className="
    mt-4

    uppercase

    tracking-[3px]
    sm:tracking-[5px]

    text-sm
    sm:text-base

    text-white/70
  "
>
              Every Picture Holds a Memory
            </p>

          </div>

          {/* Animated Grid */}
          <div
            className="
    mt-16

    grid

    grid-cols-1
    sm:grid-cols-2
    xl:grid-cols-4

    gap-8
  "
          >

            <ArchiveCard
              delay={0}
              title="PHOTOSHOOT"
              images={[
                "/assets/archive/d1.jpg",
                "/assets/archive/d2.jpg",
                "/assets/archive/d3.jpg",
                "/assets/archive/d4.jpg",
                "/assets/archive/d5.jpg",
                "/assets/archive/d6.jpg",
                "/assets/archive/d7.jpg",
                "/assets/archive/d8.jpg",
                "/assets/archive/d9.jpg",
                "/assets/archive/d10.jpg",
              ]}
              story="Every photoshoot tells their story. Get to know NewJeans through moments that capture their beauty."

            />

            <ArchiveCard
              delay={0.15}
              title="SELFIE"
              images={[
                "/assets/archive/s1.jpg",
                "/assets/archive/s2.jpg",
                "/assets/archive/s3.jpg",
                "/assets/archive/s4.jpg",
                "/assets/archive/s5.jpg",
                "/assets/archive/s6.jpg",
                "/assets/archive/s7.jpg",
                "/assets/archive/s8.jpg",
                "/assets/archive/s9.jpg",
                "/assets/archive/s10.jpg",
              ]}
              story="See NewJeans up close through a gallery of fun, candid, and memorable selfies."

            />

            <ArchiveCard
              delay={0.3}
              title="STAGE"
              images={[
                "/assets/archive/c1.jpg",
                "/assets/archive/c2.jpg",
                "/assets/archive/c3.jpg",
                "/assets/archive/c4.jpg",
                "/assets/archive/c5.jpg",
                "/assets/archive/c6.jpg",
                "/assets/archive/c7.jpg",
                "/assets/archive/c8.jpg",
                "/assets/archive/c9.jpg",
                "/assets/archive/c10.jpg",
              ]}
              story="Feel the energy of every stage through unforgettable performances and memories with fans."

            />

            <ArchiveCard
              delay={0.45}
              title="AWARDS"
              images={[
                "/assets/archive/a1.jpg",
                "/assets/archive/a2.jpg",
                "/assets/archive/a3.jpg",
                "/assets/archive/a4.jpg",
                "/assets/archive/a5.jpg",
                "/assets/archive/a6.jpg",
                "/assets/archive/a7.jpg",
                "/assets/archive/a8.jpg",
                "/assets/archive/a9.jpg",
                "/assets/archive/a10.jpg",
              ]}
              story="Celebrating every achievement that highlights NewJeans' outstanding journey."

            />

          </div>

        </section>

        <MusicPlayer
          title="New Jeans"
          artist="NewJeans"
          music="/assets/music/archive.mp3"
        />

      </div>

    </main>
  );
}