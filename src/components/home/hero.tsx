
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  Sprout,
  PiggyBank,
  Wheat,
} from "lucide-react";

const farmingAreas = [
  { label: "Poultry Farming", icon: Sprout },
  { label: "Pig Farming", icon: PiggyBank },
  { label: "Crop Production", icon: Wheat },
];

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[680px] overflow-hidden bg-[#0B2D20] sm:min-h-[700px] lg:min-h-[760px]">

      {/* Background image */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/farm-hero.jpg"
          alt="Better Future Farm poultry farming in Rwanda"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[62%_center] sm:object-center"
        />

        {/* Very subtle overall adjustment */}
        <div className="absolute inset-0 bg-black/10" />

        {/* Left-focused gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#061D14]/95 via-[#061D14]/80 via-[55%] to-transparent" />

      </div>

      {/* Main container */}
      <div className="relative mx-auto flex min-h-[680px] w-full max-w-7xl flex-col justify-between px-5 pb-7 pt-10 sm:min-h-[700px] sm:px-8 sm:pb-9 sm:pt-16 lg:min-h-[760px] lg:px-12 lg:pb-11 lg:pt-24">

        {/* Main hero content */}
        <div className="flex flex-1 items-center py-10 sm:py-12">

          <div className="w-full max-w-[700px]">

            {/* Brand label */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="mb-6 flex flex-wrap items-center gap-2.5 sm:mb-7 sm:gap-3"
            >
              <span className="h-[2px] w-8 bg-[#BBDDAD] sm:w-9" />

              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#D8EED4] sm:text-sm sm:tracking-[0.22em]">
                Better Future Farm
              </span>

              <span className="rounded-full border border-white/30 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-wider text-white sm:px-3 sm:text-[10px]">
                Rwanda
              </span>
            </motion.div>

            {/* Responsive heading */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="max-w-[700px] text-[clamp(2.35rem,6.2vw,5.8rem)] font-bold leading-[1.06] tracking-[-0.055em]"
            >
              <span className="block text-white">
                Growing today.
              </span>

              <span className="block text-[#BBDDAD]">
                Building a better
              </span>

              <span className="block text-white">
                future.
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="mt-5 max-w-[510px] text-sm leading-6 !text-white/90 sm:mt-6 sm:text-lg sm:leading-8"
            >
              Quality poultry, healthy livestock and productive
              crop farming for a stronger, more sustainable Rwanda.
            </motion.p>

            {/* Responsive action buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="mt-7 flex w-full flex-col items-start gap-3 sm:mt-9 sm:flex-row sm:items-center sm:gap-4"
            >

              {/* Primary button */}
              <Link
                href="/products"
                className="group inline-flex min-h-[54px] w-full max-w-[340px] items-center justify-center gap-4 rounded-full bg-[#E7F1E3] px-5 text-sm font-bold text-[#174B32] shadow-xl shadow-black/20 transition-all duration-300 hover:-translate-y-1 hover:bg-white sm:w-auto sm:min-h-[58px] sm:px-7"
              >
                Explore Our Products

                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#174B32] text-white transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight size={18} />
                </span>
              </Link>

              {/* Secondary button */}
              <Link
                href="/farming"
                className="group inline-flex min-h-[54px] w-full max-w-[340px] items-center justify-center gap-3 rounded-full border border-white/60 bg-[#174B32]/95 px-5 text-sm font-bold !text-white shadow-lg shadow-black/10 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-white hover:bg-[#205C3D] sm:w-auto sm:min-h-[58px] sm:px-7"
              >
                <span className="!text-white">
                  Discover Our Farm
                </span>

                <ArrowRight
                  size={18}
                  className="shrink-0 text-white transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>

            </motion.div>

          </div>
        </div>

        {/* Farming categories */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          className="mt-10 border-t border-white/25 pt-5 sm:mt-14 sm:pt-6"
        >

          {/* Mobile grid / Desktop horizontal layout */}
          <div className="grid grid-cols-2 gap-x-4 gap-y-4 sm:flex sm:flex-wrap sm:items-center sm:gap-x-10 sm:gap-y-5">

            {farmingAreas.map(({ label, icon: Icon }) => (
              <div
                key={label}
                className="flex min-w-0 items-center gap-2.5"
              >
                <Icon
                  size={18}
                  strokeWidth={1.8}
                  className="shrink-0 text-[#BBDDAD] sm:h-5 sm:w-5"
                />

                <span className="text-xs font-medium text-white sm:text-sm">
                  {label}
                </span>
              </div>
            ))}

          </div>
        </motion.div>

      </div>
    </section>
  );
}
