"use client";

interface PixelButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
}

export default function PixelButton({
  children,
  onClick,
}: PixelButtonProps) {
  return (
    <button
      onClick={onClick}
      className="
        group
        relative
        overflow-hidden

        px-8
        py-3

        sm:px-10
        sm:py-4

        lg:px-14
        lg:py-4

        rounded-full

        border
        border-white/40

        bg-white/10
        backdrop-blur-xl

        text-white

        text-sm
        sm:text-base
        lg:text-lg

        font-semibold
        tracking-[0.25em]
        uppercase

        shadow-[0_0_30px_rgba(59,130,246,.45)]

        transition-all
        duration-300

        animate-breathe

        hover:scale-105
        hover:-translate-y-1
        hover:border-blue-300
        hover:bg-blue-400/20
        hover:shadow-[0_0_45px_rgba(96,165,250,.8)]

        active:scale-95
      "
    >
      <span className="relative z-10 flex items-center gap-3">
        <span>▶</span>
        {children}
      </span>

      <span
        className="
          absolute
          top-0
          -left-full
          h-full
          w-1/2
          skew-x-12
          bg-white/20
          transition-all
          duration-700
          group-hover:left-[150%]
        "
      />
    </button>
  );
}