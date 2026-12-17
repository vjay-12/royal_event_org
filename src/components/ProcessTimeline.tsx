"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { PROCESS_STAGES } from "@/data/velvetData";
import { TimestampEyebrow } from "@/components/EditorialPrimitives";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function ProcessTimeline() {
  return (
    <section
      id="process"
      className="scroll-mt-20 overflow-hidden bg-[#F7F1E5] py-20 text-[#211B18] lg:py-24"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-10">
        {/* Intro Header */}
        <div className="mx-auto max-w-2xl text-center">
          <TimestampEyebrow time="16:00" label="How we execute" tone="light" />
          <h2 className="mt-4 font-serif text-4xl leading-[1.06] font-normal tracking-[-0.02em] text-[#211B18] sm:text-5xl">
            Calm coordination,{" "}
            <em className="italic text-[#8F2D1E]">
              months before the first garland.
            </em>
          </h2>
          <p className="mt-3 text-sm leading-relaxed font-light text-[#665B52] sm:text-base">
            A calm family ritual starts with an unhurried blueprint, clear
            vendor cueing, and one accountable floor manager on Muhurtham day.
          </p>
        </div>

        {/* Alternating Vertical Spine Timeline */}
        <div className="relative mt-16">
          {/* Vertical Spine Hairline */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-5 w-[1px] bg-[#9A7234]/25 md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-14 md:space-y-20">
            {PROCESS_STAGES.map((stage, idx) => {
              const isPhotoLeft = idx % 2 === 0;
              return (
                <motion.div
                  key={stage.step}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.65, ease: EASE }}
                  className="relative grid grid-cols-1 items-center gap-6 pl-14 md:grid-cols-2 md:gap-16 md:pl-0"
                >
                  {/* Glowing Sindoor Milestone Dot */}
                  <span
                    aria-hidden="true"
                    className="absolute top-6 left-5 z-10 h-3 w-3 -translate-x-1/2 rounded-full bg-[#8F2D1E] ring-4 ring-[#8F2D1E]/18 md:top-1/2 md:left-1/2 md:-translate-y-1/2"
                  />

                  {/* Photo Side */}
                  <div
                    className={`flex ${
                      isPhotoLeft
                        ? "md:justify-end"
                        : "md:order-2 md:justify-start"
                    }`}
                  >
                    <div className="relative h-28 w-28 overflow-hidden rounded-full border border-[#9A7234]/40 bg-[#EDE3D2] p-1 sm:h-36 sm:w-36 md:h-40 md:w-40">
                      <div className="relative h-full w-full overflow-hidden rounded-full">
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
                  </div>

                  {/* Editorial Copy Side */}
                  <div
                    className={
                      isPhotoLeft
                        ? "md:pl-4"
                        : "md:order-1 md:pr-4 md:text-right"
                    }
                  >
                    <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#8F2D1E] tabular-nums">
                      {stage.step} &middot; {stage.timing}
                    </span>
                    <h3 className="mt-2 font-serif text-3xl font-normal tracking-[-0.015em] text-[#211B18] sm:text-4xl">
                      {stage.title}
                    </h3>
                    <p
                      className={`mt-2.5 max-w-md text-sm leading-relaxed font-light text-[#665B52] ${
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
      </div>
    </section>
  );
}
