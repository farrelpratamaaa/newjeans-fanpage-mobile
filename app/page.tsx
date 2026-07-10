import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Image from "next/image";
import MusicPlayer from "@/components/MusicPlayer";
import FloatingDecorations from "@/components/FloatingDecorations";

export default function Home() {
  return (
    <main className="relative h-screen w-full overflow-hidden">

      {/* Background */}
      <Image
        src="/assets/images/landingpage.jpg"
        alt="NewJeans"
        fill
        priority
        className="object-cover"
      />

      {/* Blue Overlay */}
      <div className="absolute inset-0 bg-[#1d4ed8]/40 backdrop-blur-[2px]" />

      {/* Main Content */}
      <div className="relative z-10 flex h-full flex-col">

        <Header />
<FloatingDecorations />
        <Hero />
        <MusicPlayer
  title="Attention"
  artist="NewJeans"
  music="/assets/music/landing.mp3"
/>

      </div>

    </main>
  );
}