import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CLOUD_POP_MESSAGES } from '../data/luckContent';
import { playPop } from '../utils/soundEffects';

interface AmbientSkyProps {
  soundEnabled: boolean;
}

interface FloatingBubble {
  id: number;
  left: string;
  top: string;
  size: number;
  tint: string;
  duration: number;
  delay: number;
}

interface PoppedToast {
  id: string;
  left: string;
  top: string;
  text: string;
}

const BUBBLES: FloatingBubble[] = [
  { id: 1, left: '6%', top: '18%', size: 54, tint: 'from-[#FFF4D6]/85 to-[#FFE5D9]/75', duration: 6.5, delay: 0 },
  { id: 2, left: '88%', top: '16%', size: 60, tint: 'from-[#DFF7EC]/85 to-[#EBF6FF]/75', duration: 7.2, delay: 0.7 },
  { id: 3, left: '4%', top: '58%', size: 48, tint: 'from-[#F3EBFF]/85 to-[#FFEBF2]/75', duration: 8, delay: 1.3 },
  { id: 4, left: '90%', top: '54%', size: 52, tint: 'from-[#FFE8DC]/85 to-[#FFF6DA]/75', duration: 6.8, delay: 0.4 },
  { id: 5, left: '10%', top: '82%', size: 46, tint: 'from-[#E2F7EE]/85 to-[#FFF7DF]/75', duration: 7.5, delay: 1.8 },
  { id: 6, left: '86%', top: '80%', size: 50, tint: 'from-[#FFEAF0]/85 to-[#F1EAFF]/75', duration: 7, delay: 1.1 },
];

export function AmbientSky({ soundEnabled }: AmbientSkyProps) {
  const [poppedIds, setPoppedIds] = useState<number[]>([]);
  const [toasts, setToasts] = useState<PoppedToast[]>([]);

  const handlePop = (bubble: FloatingBubble) => {
    if (poppedIds.includes(bubble.id)) return;
    playPop(soundEnabled);

    setPoppedIds((prev) => [...prev, bubble.id]);

    const message =
      CLOUD_POP_MESSAGES[Math.floor(Math.random() * CLOUD_POP_MESSAGES.length)];
    const toastId = `${bubble.id}-${Date.now()}`;
    setToasts((prev) => [...prev, { id: toastId, left: bubble.left, top: bubble.top, text: message }]);

    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== toastId));
    }, 1700);

    // Respawn softly so user can keep popping whenever they want a micro-break
    window.setTimeout(() => {
      setPoppedIds((prev) => prev.filter((id) => id !== bubble.id));
    }, 4500);
  };

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Drifting Pastel Fluffy Clouds */}
      <motion.svg
        viewBox="0 0 220 90"
        className="absolute top-[7%] left-[-4%] w-48 opacity-65 sm:w-64"
        animate={{ x: [0, 36, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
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
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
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
        transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path
          d="M36 74H176C191 74 203 63 203 48C203 35 193 24 180 23C173 10 159 2 143 2C125 2 110 13 105 28C99 24 91 22 83 22C67 22 54 34 52 50C40 51 31 60 31 70C31 72 33 74 36 74Z"
          fill="#FFFFFF"
        />
      </motion.svg>

      {/* Interactive Clover Bubbles along screen edges */}
      {BUBBLES.map((bubble) => {
        const isPopped = poppedIds.includes(bubble.id);
        return (
          <AnimatePresence key={bubble.id}>
            {!isPopped && (
              <motion.button
                type="button"
                aria-label="Bấm vỡ bong bóng may mắn để thư giãn"
                onClick={() => handlePop(bubble)}
                style={{
                  left: bubble.left,
                  top: bubble.top,
                  width: bubble.size,
                  height: bubble.size,
                }}
                initial={{ scale: 0, opacity: 0 }}
                animate={{
                  scale: 1,
                  opacity: 0.85,
                  y: [0, -14, 0],
                  x: [0, 6, 0],
                }}
                exit={{ scale: 1.45, opacity: 0 }}
                transition={{
                  scale: { duration: 0.35 },
                  opacity: { duration: 0.35 },
                  y: { duration: bubble.duration, repeat: Infinity, ease: 'easeInOut', delay: bubble.delay },
                  x: { duration: bubble.duration * 1.1, repeat: Infinity, ease: 'easeInOut', delay: bubble.delay },
                }}
                whileHover={{ scale: 1.12 }}
                whileTap={{ scale: 0.9 }}
                className={`pointer-events-auto absolute hidden cursor-pointer items-center justify-center rounded-full border border-white/90 bg-gradient-to-br ${bubble.tint} shadow-[0_8px_24px_rgba(220,165,145,0.22)] backdrop-blur-sm sm:flex`}
                title="Bấm nhẹ để nổ bong bóng xả stress"
              >
                {/* Tiny 4-leaf clover inside bubble */}
                <svg viewBox="0 0 28 28" className="h-5 w-5 opacity-80">
                  <circle cx="10.5" cy="10.5" r="4.5" fill="#6CD3AB" />
                  <circle cx="17.5" cy="10.5" r="4.5" fill="#4EC297" />
                  <circle cx="10.5" cy="17.5" r="4.5" fill="#57C99F" />
                  <circle cx="17.5" cy="17.5" r="4.5" fill="#7EE0B9" />
                  <circle cx="14" cy="14" r="2" fill="#FFF7D6" />
                </svg>
              </motion.button>
            )}
          </AnimatePresence>
        );
      })}

      {/* Floating Pop Micro-Messages */}
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            style={{ left: toast.left, top: toast.top }}
            initial={{ opacity: 0, y: 6, scale: 0.85 }}
            animate={{ opacity: 1, y: -26, scale: 1 }}
            exit={{ opacity: 0, y: -44, scale: 0.95 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="absolute -translate-x-1/4 rounded-full border border-[#F3E2D7] bg-white/92 px-3.5 py-1.5 text-xs font-bold whitespace-nowrap text-[#5A4945] shadow-md"
          >
            {toast.text}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
