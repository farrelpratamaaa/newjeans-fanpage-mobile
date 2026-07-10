"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaBars, FaTimes } from "react-icons/fa";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const menus = [
    { name: "HOME", href: "/" },
    { name: "ARCHIVE", href: "/archive" },
    { name: "MINJI", href: "/minji" },
    { name: "HANNI", href: "/hanni" },
    { name: "HAERIN", href: "/haerin" },
    { name: "DANIELLE", href: "/danielle" },
    { name: "HYEIN", href: "/hyein" },
  ];

  return (
    <>
      <header
        className="
          absolute
          top-0
          left-0
          w-full
          z-50

          px-5
          md:px-10

          py-6

          flex
          items-center
          justify-between
        "
      >
        {/* Logo */}
        <h1
          className="
            text-white
            text-sm
            md:text-lg

            font-light
            tracking-[3px]
          "
        >
          by frlprtmaa
        </h1>

        {/* Desktop Menu */}
        <nav className="hidden lg:flex gap-4">
          {menus.map((menu) => {
            const active = pathname === menu.href;

            return (
              <Link
                key={menu.name}
                href={menu.href}
                className={`
                  px-7
                  py-3

                  rounded-xl

                  border
                  backdrop-blur-md

                  font-semibold
                  tracking-wider

                  transition-all
                  duration-300

                  ${
                    active
                      ? "bg-blue-500 border-blue-300 text-white shadow-[0_0_30px_rgba(96,165,250,.9)]"
                      : "bg-white/15 border-white/30 text-white hover:bg-blue-400 hover:scale-105 hover:shadow-[0_0_25px_rgba(96,165,250,.8)]"
                  }
                `}
              >
                {menu.name}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Button */}
        <button
          onClick={() => setOpen(!open)}
          className="
            lg:hidden

            text-white

            text-2xl

            rounded-xl

            bg-white/10

            border
            border-white/20

            p-3

            backdrop-blur-xl
          "
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.25 }}
            className="
              fixed

              top-20
              left-5
              right-5

              z-40

              rounded-3xl

              bg-[#1d4ed8]/90

              backdrop-blur-xl

              border
              border-white/20

              p-6

              lg:hidden
            "
          >
            <div className="flex flex-col gap-3">
              {menus.map((menu) => {
                const active = pathname === menu.href;

                return (
                  <Link
                    key={menu.name}
                    href={menu.href}
                    onClick={() => setOpen(false)}
                    className={`
                      rounded-xl
                      px-5
                      py-4

                      text-center
                      font-semibold

                      transition-all

                      ${
                        active
                          ? "bg-white text-blue-700"
                          : "bg-white/10 text-white hover:bg-white/20"
                      }
                    `}
                  >
                    {menu.name}
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}