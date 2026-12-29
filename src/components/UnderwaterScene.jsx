
import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";

const bubbles = Array.from({ length: 18 }, (_, index) => ({
  id: index,
  left: `${7 + ((index * 29) % 86)}%`,
  size: 3 + (index % 4) * 3,
  duration: 11 + (index % 6) * 2,
  delay: -(index * 1.8),
  drift: index % 2 ? 22 : -22,
}));

export default function UnderwaterScene({ children }) {
  const sceneRef = useRef(null);
  const videoRef = useRef(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sceneRef,
    offset: ["start start", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 65,
    damping: 26,
    restDelta: 0.001,
  });

  const videoY = useTransform(smoothProgress, [0, 1], [0, 95]);
  const videoScale = useTransform(smoothProgress, [0, 1], [1.08, 1.14]);
  const lightY = useTransform(smoothProgress, [0, 1], [0, 55]);
  const lightOpacity = useTransform(smoothProgress, [0, 1], [0.25, 0.08]);

  return (
    <section
      id="home"
      ref={sceneRef}
      className="relative isolate min-h-[100svh] overflow-hidden bg-ocean"
    >
      {/* Underwater background video */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-12 z-0 overflow-hidden"
        style={{
          y: reducedMotion ? 0 : videoY,
          scale: reducedMotion ? 1.08 : videoScale,
          willChange: reducedMotion ? "auto" : "transform",
        }}
      >
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="h-full w-full object-cover object-[60%_center] sm:object-center"
        >
          <source src="/videos/banner-video.mp4" type="video/mp4" />
        </video>
      </motion.div>

      {/* Keep heading readable over the video */}
      <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#021722]/90 via-[#021722]/50 to-[#021722]/5" />
      <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-ocean via-ocean/10 to-[#021722]/15" />

      {/* Light beams */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2]"
        style={{
          y: reducedMotion ? 0 : lightY,
          opacity: reducedMotion ? 0.14 : lightOpacity,
          background:
            "repeating-conic-gradient(from 190deg at 75% -15%, transparent 0deg 8deg, rgba(170,235,240,0.14) 9deg 12deg, transparent 13deg 23deg)",
          maskImage: "linear-gradient(to bottom, black, transparent 85%)",
        }}
      />

      {/* Ambient bubbles */}
      {!reducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[3] overflow-hidden"
        >
          {bubbles.map((bubble) => (
            <motion.span
              key={bubble.id}
              className="absolute rounded-full border border-white/30 bg-white/10"
              style={{
                left: bubble.left,
                bottom: "-4%",
                width: bubble.size,
                height: bubble.size,
              }}
              animate={{
                y: [0, -1100],
                x: [0, bubble.drift],
                opacity: [0, 0.4, 0],
              }}
              transition={{
                duration: bubble.duration,
                delay: bubble.delay,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          ))}
        </div>
      )}

      {/* Hero content from App.jsx */}
      <div className="relative z-10">{children}</div>
    </section>
  );
}
