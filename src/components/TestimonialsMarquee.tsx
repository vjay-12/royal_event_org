"use client";

import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
} from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Star,
} from "lucide-react";
import { FAMILY_STORIES } from "@/data/portfolio";
import { CONTACT_DETAILS } from "@/data/showcaseData";
import VideoStories from "@/components/VideoStories";

const MARQUEE_ITEMS = [...FAMILY_STORIES, ...FAMILY_STORIES];
const CARD_STEP = 396; // 372px card + 24px gap
const SPEED_PX_PER_SEC = 38;

export default function TestimonialsMarquee() {
  const marqueeContainerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const wasDraggedRef = useRef(false);
  const x = useMotionValue(0);

  const isInView = useInView(marqueeContainerRef, { once: true, amount: 0.3 });
  const [canAutoScroll, setCanAutoScroll] = useState(false);
  const [loopWidth, setLoopWidth] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isStepping, setIsStepping] = useState(false);

  useEffect(() => {
    if (!isInView) return;
    const timer = window.setTimeout(() => {
      setCanAutoScroll(true);
    }, 1500);
    return () => window.clearTimeout(timer);
  }, [isInView]);

  useEffect(() => {
    const measure = () => {
      if (!trackRef.current) return;
      setLoopWidth(trackRef.current.scrollWidth / 2);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const wrapX = (val: number, width: number) => {
    if (width <= 0) return val;
    let wrapped = val % width;
    if (wrapped > 0) wrapped -= width;
    if (wrapped <= -width) wrapped += width;
    return wrapped;
  };

  useAnimationFrame((_, delta) => {
    if (!canAutoScroll || isHovered || isDragging || isStepping || loopWidth <= 0) return;
    const next = x.get() - (SPEED_PX_PER_SEC * delta) / 1000;
    x.set(wrapX(next, loopWidth));
  });

  const handleStep = (direction: -1 | 1) => {
    if (loopWidth <= 0) return;
    setIsStepping(true);
    const current = wrapX(x.get(), loopWidth);
    const target = current + direction * -CARD_STEP;

    animate(x, target, {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1],
      onComplete: () => {
        x.set(wrapX(x.get(), loopWidth));
        setIsStepping(false);
      },
    });
  };

  return (
    <section
      id="stories"
      aria-label="Family Stories"
      className="scroll-mt-20 overflow-hidden border-b border-[#E2D9C9] bg-[#F8F5F0] py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1260px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 border-b border-[#E2D9C9] pb-7 md:flex-row md:items-end">
          <div>
            <span className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#8F6D24]">
              07 · Family Stories
            </span>
            <h2 className="mt-2 font-serif text-3xl font-normal tracking-[-0.02em] text-[#1C191F] sm:text-4xl lg:text-[2.85rem]">
              Trusted Across{" "}
              <em className="italic text-[#3A1456]">Generations</em>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={CONTACT_DETAILS.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border-b border-[#8F6D24] pb-1 text-xs font-medium tracking-[0.18em] uppercase text-[#1C191F] transition-colors hover:border-[#3A1456] hover:text-[#3A1456]"
            >
              <MapPin className="h-3.5 w-3.5 text-[#3A1456]" />
              <span>Google Business Profile (5.0 &#9733;)</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            {/* Prev / Next Carousel Controls */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleStep(-1)}
                aria-label="Previous family testimonial"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-[4px] border border-[#E2D9C9] bg-[#EFE9DF] text-[#1C191F] transition-colors hover:border-[#3A1456] hover:bg-[#3A1456] hover:text-[#F8F5F0]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => handleStep(1)}
                aria-label="Next family testimonial"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-[4px] border border-[#E2D9C9] bg-[#EFE9DF] text-[#1C191F] transition-colors hover:border-[#3A1456] hover:bg-[#3A1456] hover:text-[#F8F5F0]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Vertical 9:16 Celebration Reels & Moments */}
      <VideoStories />

      {/* Seamless 6-Card Horizontal Scrolling Marquee Track */}
      <div
        ref={marqueeContainerRef}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocus={() => setIsHovered(true)}
        onBlur={() => setIsHovered(false)}
        className="relative mt-14 cursor-grab select-none active:cursor-grabbing"
      >
        <motion.div
          ref={trackRef}
          style={{ x }}
          drag="x"
          dragMomentum={false}
          onDragStart={() => {
            wasDraggedRef.current = true;
            setIsDragging(true);
          }}
          onDragEnd={() => {
            setIsDragging(false);
            if (loopWidth > 0) {
              x.set(wrapX(x.get(), loopWidth));
            }
            window.setTimeout(() => {
              wasDraggedRef.current = false;
            }, 80);
          }}
          className="flex w-max gap-6 px-5 sm:px-8"
        >
          {MARQUEE_ITEMS.map((story, idx) => (
            <a
              key={`${story.family}-${idx}`}
              href={story.reviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              draggable={false}
              aria-label={`Read Google review by ${story.family} (${story.location})`}
              onClick={(e) => {
                if (wasDraggedRef.current) {
                  e.preventDefault();
                }
              }}
              className="flex min-h-[268px] w-[300px] shrink-0 cursor-pointer flex-col justify-between overflow-hidden rounded-[6px] border border-[#E2D9C9] bg-[#EFE9DF]/65 p-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3A1456] sm:min-h-[276px] sm:w-[372px] sm:p-6"
            >
              <div>
                {/* Star Rating + Occasion Tag */}
                <div className="flex items-center justify-between gap-3 border-b border-[#E2D9C9] pb-3">
                  <div
                    className="flex items-center gap-1"
                    aria-label={`${story.rating} out of 5 stars`}
                  >
                    {Array.from({ length: story.rating }).map((_, sIdx) => (
                      <Star
                        key={sIdx}
                        className="h-3.5 w-3.5 fill-[#C8A44D] text-[#C8A44D]"
                      />
                    ))}
                  </div>
                  <span className="text-[10px] font-medium tracking-[0.18em] uppercase text-[#3A1456]">
                    {story.occasion}
                  </span>
                </div>

                <blockquote className="mt-3.5 line-clamp-4 font-serif text-lg leading-[1.48] italic text-[#1C191F] sm:text-[1.18rem]">
                  “{story.quote}”
                </blockquote>
                {story.highlightNote && (
                  <p className="mt-2 text-[11px] leading-snug font-normal tracking-[0.02em] text-[#5B5263]">
                    {story.highlightNote}
                  </p>
                )}
              </div>

              <div className="mt-4 border-t border-[#E2D9C9] pt-3">
                <div className="text-sm font-medium text-[#1C191F]">
                  {story.family}
                </div>
                <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 text-[11px] font-medium tracking-[0.16em] uppercase">
                  <span className="text-[#5B5263]">{story.location}</span>
                  <span className="inline-flex items-center gap-1 text-[#3A1456]">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#8F6D24]" />
                    <span>Verified Celebration</span>
                  </span>
                </div>
              </div>
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
