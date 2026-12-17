import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { playCloverSparkle } from "../utils/soundEffects";

interface AmbientSkyProps {
  soundEnabled: boolean;
}

interface FloatingBubble {
  id: number;
  left?: string;
  right?: string;
  top: string;
  size: number;
  tint: string;
  duration: number;
  delay: number;
  mobileVisible?: boolean;
}

const BUBBLES: FloatingBubble[] = [
  {
    id: 1,
    left: "2.5%",
    top: "16%",
    size: 54,
    tint: "from-[#FFF4D6]/90 to-[#FFE5D9]/80",
    duration: 6.5,
    delay: 0,
    mobileVisible: true,
  },
  {
    id: 2,
    right: "2.5%",
    top: "15%",
    size: 58,
    tint: "from-[#DFF7EC]/90 to-[#EBF6FF]/80",
    duration: 7.2,
    delay: 0.7,
    mobileVisible: true,
  },
  {
    id: 3,
    left: "2%",
    top: "52%",
    size: 50,
    tint: "from-[#F3EBFF]/90 to-[#FFEBF2]/80",
    duration: 8,
    delay: 1.3,
  },
  {
    id: 4,
    right: "2.5%",
    top: "50%",
    size: 52,
    tint: "from-[#FFE8DC]/90 to-[#FFF6DA]/80",
    duration: 6.8,
    delay: 0.4,
  },
  {
    id: 5,
    left: "3.5%",
    top: "82%",
    size: 48,
    tint: "from-[#E2F7EE]/90 to-[#FFF7DF]/80",
    duration: 7.5,
    delay: 1.8,
  },
  {
    id: 6,
    right: "3.5%",
    top: "80%",
    size: 50,
    tint: "from-[#FFEAF0]/90 to-[#F1EAFF]/80",
    duration: 7,
    delay: 1.1,
  },
];

export function AmbientSky({ soundEnabled }: AmbientSkyProps) {
  const [poppedIds, setPoppedIds] = useState<number[]>([]);

  const handlePop = (bubble: FloatingBubble) => {
    if (poppedIds.includes(bubble.id)) return;
    playCloverSparkle(soundEnabled);

    setPoppedIds((prev) => [...prev, bubble.id]);

    // Respawn softly so user can keep selecting 4-leaf clovers anytime
    window.setTimeout(() => {
      setPoppedIds((prev) => prev.filter((id) => id !== bubble.id));
    }, 4500);
  };

  return (
    <>
      {/* Soft Drifting Pastel Clouds behind content */}
      <div
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
        aria-hidden="true"
      >
        <motion.svg
          viewBox="0 0 220 90"
          className="absolute top-[7%] left-[-4%] w-48 opacity-65 sm:w-64"
          animate={{ x: [0, 36, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        >
          <path
            d="M42 74H178C194 74 206 62 206 47C206 33 195 22 181 21C175 9 162 2 147 2C131 2 117 11 111 25C105 21 98 18 90 18C73 18 59 31 57 47C45 48 36 57 36 68C36 71 39 74 42 74Z"
            fill="#FFFFFF"
          />
        </motion.svg>

        <motion.svg
          viewBox="0 0 220 90"
          className="absolute top-[12%] right-[-3%] w-44 opacity-60 sm:w-60"
          animate={{ x: [0, -32, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        >
          <path
            d="M36 74H176C191 74 203 63 203 48C203 35 193 24 180 23C173 10 159 2 143 2C125 2 110 13 105 28C99 24 91 22 83 22C67 22 54 34 52 50C40 51 31 60 31 70C31 72 33 74 36 74Z"
            fill="#FFFFFF"
          />
        </motion.svg>

        <motion.svg
          viewBox="0 0 220 90"
          className="absolute bottom-[6%] left-[12%] hidden w-56 opacity-45 md:block"
          animate={{ x: [0, 24, 0] }}
          transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
        >
          <path
            d="M36 74H176C191 74 203 63 203 48C203 35 193 24 180 23C173 10 159 2 143 2C125 2 110 13 105 28C99 24 91 22 83 22C67 22 54 34 52 50C40 51 31 60 31 70C31 72 33 74 36 74Z"
            fill="#FFFFFF"
          />
        </motion.svg>
      </div>

      {/* Interactive 4-Leaf Clover Bubbles (z-20 so margins never block clicks) */}
      <div className="pointer-events-none fixed inset-0 z-20 overflow-hidden select-none">
        {BUBBLES.map((bubble) => {
          const isPopped = poppedIds.includes(bubble.id);
          return (
            <AnimatePresence key={bubble.id}>
              {!isPopped && (
                <motion.button
                  type="button"
                  aria-label="Chọn cỏ bốn lá may mắn"
                  onClick={() => handlePop(bubble)}
                  style={{
                    left: bubble.left,
                    right: bubble.right,
                    top: bubble.top,
                    width: bubble.size,
                    height: bubble.size,
                  }}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{
                    scale: 1,
                    opacity: 0.9,
                    y: [0, -14, 0],
                    x: [0, 5, 0],
                  }}
                  exit={{ scale: 1.5, opacity: 0, rotate: 28 }}
                  transition={{
                    scale: { duration: 0.35 },
                    opacity: { duration: 0.35 },
                    y: {
                      duration: bubble.duration,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: bubble.delay,
                    },
                    x: {
                      duration: bubble.duration * 1.1,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: bubble.delay,
                    },
                  }}
                  whileHover={{ scale: 1.16, rotate: 12 }}
                  whileTap={{ scale: 0.88 }}
                  className={`pointer-events-auto absolute ${
                    bubble.mobileVisible ? "flex" : "hidden md:flex"
                  } cursor-pointer items-center justify-center rounded-full border border-white/95 bg-gradient-to-br ${bubble.tint} shadow-[0_8px_24px_rgba(220,165,145,0.24)] backdrop-blur-sm`}
                  title="Chạm vào cỏ bốn lá để nghe chuông may mắn 🍀"
                >
                  <svg viewBox="0 0 28 28" className="h-6 w-6">
                    <circle cx="10.5" cy="10.5" r="4.6" fill="#6CD3AB" />
                    <circle cx="17.5" cy="10.5" r="4.6" fill="#4EC297" />
                    <circle cx="10.5" cy="17.5" r="4.6" fill="#57C99F" />
                    <circle cx="17.5" cy="17.5" r="4.6" fill="#7EE0B9" />
                    <circle cx="14" cy="14" r="2.1" fill="#FFF7D6" />
                  </svg>
                </motion.button>
              )}
            </AnimatePresence>
          );
        })}
      </div>
    </>
  );
}
