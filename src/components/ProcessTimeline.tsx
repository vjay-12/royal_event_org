"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { PROCESS_STAGES } from "@/data/velvetData";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function ProcessTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 70%"],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="process"
      className="scroll-mt-20 bg-[#F5EFE8] py-20 text-[#14100E] lg:py-28"
    >
      <div
        ref={containerRef}
        className="relative mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-10"
      >
        {/* Background Center Line */}
        <div
          aria-hidden="true"
          className="absolute top-0 bottom-0 left-9 w-[1px] bg-[#14100E]/12 md:left-1/2 md:-translate-x-1/2"
        />

        {/* Animated Vermilion Progress Fill Line */}
        <motion.div
          aria-hidden="true"
          style={{ scaleY: lineScaleY, transformOrigin: "top" }}
          className="absolute top-0 bottom-0 left-9 w-[2px] bg-[#D94A1E] md:left-1/2 md:-translate-x-1/2"
        />

        <div className="space-y-16 md:space-y-24">
          {PROCESS_STAGES.map((stage, idx) => {
            const isPhotoLeft = idx % 2 === 0;
            return (
              <motion.div
                key={stage.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, ease: EASE }}
                className="relative grid grid-cols-1 items-center gap-6 pl-14 md:grid-cols-2 md:gap-20 md:pl-0"
              >
                {/* Glowing Milestone Dot */}
                <span
                  aria-hidden="true"
                  className="absolute top-7 left-4 z-10 h-3 w-3 -translate-x-1/2 rounded-full bg-[#D94A1E] ring-4 ring-[#D94A1E]/20 md:top-1/2 md:left-1/2 md:-translate-y-1/2"
                />

                {/* Circular Cropped Event Photo */}
                <div
                  className={`flex ${
                    isPhotoLeft
                      ? "md:justify-end"
                      : "md:order-2 md:justify-start"
                  }`}
                >
                  <div className="relative h-28 w-28 overflow-hidden rounded-full border border-[#14100E]/10 bg-[#ECE4DA] sm:h-36 sm:w-36 md:h-40 md:w-40">
                    <Image
                      src={stage.image}
                      alt={stage.alt}
                      fill
                      sizes="160px"
                      className={`h-full w-full ${
                        stage.imageClass ?? "object-cover object-center"
                      }`}
                    />
                  </div>
                </div>

                {/* Stage Copy */}
                <div className={isPhotoLeft ? "" : "md:order-1 md:text-right"}>
                  <span className="text-xs font-medium text-[#D94A1E] tabular-nums">
                    {stage.step} &middot; {stage.timing}
                  </span>
                  <h3 className="mt-2 font-sans text-3xl font-bold tracking-[-0.025em] text-[#14100E] sm:text-4xl">
                    {stage.title}
                  </h3>
                  <p
                    className={`mt-2.5 max-w-sm text-sm leading-relaxed text-[#5C534C] ${
                      isPhotoLeft ? "" : "md:ml-auto"
                    }`}
                  >
                    {stage.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
