"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Letter from "./Letter";

export default function InvitationExperience() {
  const [stage, setStage] = useState<"sealed" | "zoomed" | "opened">("sealed");
  const containerRef = useRef<HTMLDivElement>(null);

  const ZOOM_SCALE = 1.05;
  const letterScrollY = useRef(0);

  const handleSealClick = () => {
    if (stage === "sealed") {
      setStage("zoomed");
      // After zooming, automatically proceed to open after a delay
      setTimeout(() => {
        setStage("opened");
      }, 1500); // Wait 1.5s for zoom to finish before opening
    }
  };

  return (
    <div
      className="relative w-full h-dvh overflow-hidden bg-stone-900 select-none flex items-end justify-center"
      ref={containerRef}
    >
      {/* SCENIC FULL SCREEN BACKGROUND */}
      <motion.div
        className="absolute inset-0 pointer-events-none origin-bottom"
        animate={{
          scale: stage === "sealed" ? 1 : ZOOM_SCALE,
          y: stage === "opened" ? "5%" : "0%", // Slightly shift background down when letter is fully read if we want, or keep static. Let's keep static at ZOOM_SCALE.
        }}
        transition={{ duration: 1.5, ease: [0.25, 1, 0.5, 1] }}
      >
        <Image
          src="/assets/images/bg.jpeg"
          alt="Scenic Background"
          fill
          className="object-cover opacity-80"
          priority
        />
        {/* Subtle vignette */}
        <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/20 to-black/40" />
      </motion.div>

      {/* ENVELOPE / SCENE CONTAINER */}
      <motion.div
        className="relative z-10 w-full max-w-2xl px-4 pb-12 flex flex-col items-center justify-end origin-bottom"
        animate={{
          scale: stage === "sealed" ? 1 : ZOOM_SCALE,
          y: stage === "sealed" ? "0%" : "15%",
        }}
        transition={{ duration: 1.5, ease: [0.25, 1, 0.5, 1] }}
      >
        {/* The Envelope */}
        <div className="relative w-full aspect-4/3 max-h-[60vh] mx-auto mt-auto perspective-1000">

          {/* Inner Envelope BG (Darker) */}
          <motion.div
            className="absolute inset-x-0 bottom-0 top-[20%] bg-[#d1cbbd] drop-shadow-inner border border-black/10 rounded-b-md"
            animate={{
              y: stage === "opened" ? "50vh" : "0%",
              opacity: stage === "opened" ? 0 : 1,
            }}
            transition={{ duration: 1.5, ease: [0.25, 1, 0.5, 1], delay: stage === "opened" ? 1.5 : 0 }}
          />

          {/* THE LETTER CLIP WRAPPER */}
          {/* We clip the bottom so that when the letter is at y="100%", it sits "inside" the envelope perfectly hidden. */}
          <div
            className="absolute inset-x-0 top-[20%] bottom-0 z-10 pointer-events-none"
            style={{ clipPath: "polygon(-50% -500%, 150% -500%, 150% 100%, -50% 100%)" }}
          >
            <Letter
              isOpen={stage === "opened"}
              className="absolute bottom-2 left-1/2 -translate-x-1/2"
            />
          </div>

          {/* LOWER ENVELOPE FOLDS (Front) -> Covers letter */}
          <motion.div
            className="absolute inset-x-0 bottom-0 top-[20%] z-20 pointer-events-none"
            animate={{
              y: stage === "opened" ? "50vh" : "0%",
              opacity: stage === "opened" ? 0 : 1,
            }}
            transition={{ duration: 1.5, ease: [0.25, 1, 0.5, 1], delay: stage === "opened" ? 1.5 : 0 }}
          >
            <svg viewBox="0 0 800 500" className="w-full h-full preserve-3d" preserveAspectRatio="none">
              <filter id="drop-shadow">
                <feDropShadow dx="0" dy="-4" stdDeviation="6" floodColor="#000000" floodOpacity="0.15" />
              </filter>
              <filter id="inner-shadow">
                <feDropShadow dx="0" dy="2" stdDeviation="4" floodColor="#000000" floodOpacity="0.1" />
              </filter>
              {/* Left Flap */}
              <path d="M 0 0 L 380 260 L 0 500 Z" fill="#e8dfcd" stroke="#d5ccba" strokeWidth="2" />
              {/* Right Flap */}
              <path d="M 800 0 L 420 260 L 800 500 Z" fill="#e8dfcd" stroke="#d5ccba" strokeWidth="2" />
              {/* Bottom Flap */}
              <path d="M 0 500 L 400 230 L 800 500 Z" fill="#f4ece1" stroke="#d5ccba" strokeWidth="1.5" filter="url(#drop-shadow)" />
            </svg>

            {/* Stamp Detail */}
            <div className="absolute right-6 top-8 opacity-90 scale-90 md:scale-100 -rotate-3">
              <div className="w-16 h-20 bg-[#f9f9f9] border-[3px] border-dotted border-[#cfc8b9] p-1 shadow-sm flex flex-col items-center justify-center">
                <span className="font-serif text-[10px] uppercase text-stone-500 tracking-wider text-center leading-tight">You Are<br />Invited</span>
                <div className="w-8 h-8 mt-2 opacity-50">
                  {/* Decorative flower or rings svg */}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="text-stone-700">
                    <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" />
                    <path d="M12 22C14.7614 22 17 17.5228 17 12C17 6.47715 14.7614 2 12 2C9.23858 2 7 6.47715 7 12C7 17.5228 9.23858 22 12 22Z" />
                    <path d="M22 12C22 14.7614 17.5228 17 12 17C6.47715 17 2 14.7614 2 12C2 9.23858 6.47715 7 12 7C17.5228 7 22 9.23858 22 12Z" />
                  </svg>
                </div>
              </div>
            </div>
          </motion.div>

          {/* TOP FLAP (Hinged at the top edge of the envelope body `top-[20%]`) */}
          <motion.div
            className="absolute inset-x-0 top-[20%] bottom-[20%] z-30 origin-top pointer-events-none"
            animate={{
              rotateX: stage === "opened" ? 180 : 0,
              zIndex: stage === "opened" ? 5 : 30, // Send behind letter once opened
              y: stage === "opened" ? "50vh" : "0%",
              opacity: stage === "opened" ? 0 : 1,
            }}
            transition={{
              rotateX: { duration: 1.2, ease: "easeInOut" },
              zIndex: { delay: 0.6 },
              y: { duration: 1.5, ease: [0.25, 1, 0.5, 1], delay: stage === "opened" ? 1.5 : 0 },
              opacity: { duration: 1.5, ease: [0.25, 1, 0.5, 1], delay: stage === "opened" ? 1.5 : 0 }
            }}
          >
            <svg viewBox="0 0 800 400" className="w-full h-full drop-shadow-xl" preserveAspectRatio="none">
              {/* The Flap shape pointed down */}
              <path d="M 0 0 L 400 320 L 800 0 Z" fill="#f0e9dd" stroke="#d5ccba" strokeWidth="2" />
            </svg>
          </motion.div>

          {/* SEAL AND CALL TO ACTION OVERLAY */}
          <AnimatePresence>
            {stage !== "opened" && (
              <motion.div
                className="absolute left-1/2 top-[80%] z-40 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-6"
                exit={{ opacity: 0, scale: 0.8, filter: "blur(4px)" }}
                transition={{ duration: 0.4 }}
              >
                <motion.button
                  onClick={handleSealClick}
                  className="relative group cursor-pointer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {/* Wax Seal asset (CSS Representation) */}
                  <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-red-800 shadow-[0_10px_25px_rgba(0,0,0,0.5),inset_0_4px_10px_rgba(255,255,255,0.2)] border-2 border-red-900/50 flex items-center justify-center relative overflow-hidden backdrop-blur-sm z-10 transition-transform">
                    {/* Inner wax details */}
                    <div className="absolute inset-1 rounded-full border border-red-700/50" />
                    <div className="absolute inset-2 rounded-full border border-red-900/40 shadow-inner bg-red-900/20" />

                    <span className="font-script text-white/90 text-4xl md:text-5xl -rotate-12 mt-1 drop-shadow-md">P & S</span>

                    {/* Highlight reflection */}
                    <div className="absolute top-0 left-0 w-full h-1/2 bg-linear-to-b from-white/20 to-transparent rounded-t-full" />
                  </div>

                  {/* Pulsing rings */}
                  {stage === "sealed" && (
                    <>
                      <motion.div
                        className="absolute inset-0 rounded-full bg-red-700/30 -z-10"
                        animate={{ scale: [1, 1.5], opacity: [0.8, 0] }}
                        transition={{ repeat: Infinity, duration: 2, ease: "easeOut" }}
                      />
                      <motion.div
                        className="absolute inset-0 rounded-full bg-red-700/20 -z-10"
                        animate={{ scale: [1, 1.8], opacity: [0.5, 0] }}
                        transition={{ repeat: Infinity, duration: 2, ease: "easeOut", delay: 0.5 }}
                      />
                    </>
                  )}
                </motion.button>

                {/* Instructions */}
                {stage === "sealed" && (
                  <motion.div
                    className="bg-black/40 backdrop-blur-sm text-stone-200 px-5 py-2 rounded-full text-xs uppercase tracking-[0.2em] font-medium border border-white/10"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1 }}
                  >
                    Press here to open the envelop
                  </motion.div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </motion.div>

    </div>
  );
}

