import { motion } from 'framer-motion';

interface LuckyMascotProps {
  mood?: 'idle' | 'happy' | 'celebrating';
  className?: string;
  onCloverClick?: () => void;
}

export function LuckyMascot({
  mood = 'idle',
  className = 'w-40 h-40',
  onCloverClick,
}: LuckyMascotProps) {
  const isExcited = mood === 'happy' || mood === 'celebrating';

  return (
    <motion.svg
      viewBox="0 0 220 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Mèo Thần Tài may mắn ôm cỏ 4 lá"
      animate={
        mood === 'celebrating'
          ? { y: [0, -8, 0], rotate: [0, -2, 2, 0] }
          : { y: [0, -4, 0] }
      }
      transition={{
        duration: mood === 'celebrating' ? 1.4 : 3.6,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      {/* Warm Pastel Aura */}
      <defs>
        <radialGradient id="catHalo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF4D2" stopOpacity="0.95" />
          <stop offset="60%" stopColor="#FFE6DC" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#FFE6DC" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="partyHat" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF9E84" />
          <stop offset="100%" stopColor="#F5C45E" />
        </linearGradient>
      </defs>

      <circle cx="110" cy="116" r="96" fill="url(#catHalo)" />

      {/* Sparkles around mascot */}
      <motion.g
        animate={{ opacity: [0.45, 1, 0.45], scale: [0.9, 1.12, 0.9] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        style={{ originX: '110px', originY: '110px' }}
      >
        <path
          d="M35 66L38 58L41 66L49 69L41 72L38 80L35 72L27 69L35 66Z"
          fill="#F5C45E"
        />
        <path
          d="M180 54L182.5 48L185 54L191 56.5L185 59L182.5 65L180 59L174 56.5L180 54Z"
          fill="#63CFA4"
        />
        <circle cx="44" cy="148" r="4" fill="#FFA894" opacity="0.7" />
        <circle cx="186" cy="142" r="3.5" fill="#F5C45E" opacity="0.75" />
      </motion.g>

      {/* Cute soft shadow */}
      <ellipse cx="110" cy="196" rx="52" ry="10" fill="#E9CFC4" opacity="0.55" />

      {/* Tail wagging gently */}
      <motion.path
        d="M154 166C174 162 184 146 176 132C171 124 162 128 164 136"
        stroke="#FFFFFF"
        strokeWidth="13"
        strokeLinecap="round"
        animate={{ rotate: isExcited ? [-6, 10, -6] : [-3, 5, -3] }}
        transition={{ duration: isExcited ? 0.9 : 2.5, repeat: Infinity, ease: 'easeInOut' }}
        style={{ originX: '154px', originY: '166px' }}
      />
      <motion.path
        d="M154 166C174 162 184 146 176 132C171 124 162 128 164 136"
        stroke="#E8D5CB"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
        animate={{ rotate: isExcited ? [-6, 10, -6] : [-3, 5, -3] }}
        transition={{ duration: isExcited ? 0.9 : 2.5, repeat: Infinity, ease: 'easeInOut' }}
        style={{ originX: '154px', originY: '166px' }}
      />

      {/* Round Body */}
      <ellipse
        cx="110"
        cy="154"
        rx="48"
        ry="42"
        fill="#FFFFFF"
        stroke="#E7D4C9"
        strokeWidth="3"
      />

      {/* Cozy Belly Patch */}
      <ellipse cx="110" cy="160" rx="28" ry="24" fill="#FFF8F0" />

      {/* Left Ear */}
      <motion.g
        animate={{ rotate: isExcited ? [-3, 4, -3] : [0, 2, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        style={{ originX: '76px', originY: '72px' }}
      >
        <path
          d="M66 84L57 42C56 38 61 35 65 38L95 62Z"
          fill="#FFFFFF"
          stroke="#E7D4C9"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path d="M69 75L64 49L85 64Z" fill="#FFD4C9" />
      </motion.g>

      {/* Right Ear */}
      <motion.g
        animate={{ rotate: isExcited ? [3, -4, 3] : [0, -2, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
        style={{ originX: '144px', originY: '72px' }}
      >
        <path
          d="M154 84L163 42C164 38 159 35 155 38L125 62Z"
          fill="#FFFFFF"
          stroke="#E7D4C9"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path d="M151 75L156 49L135 64Z" fill="#FFD4C9" />
      </motion.g>

      {/* Mini Birthday Party Hat */}
      <g transform="translate(110 38) rotate(-6)">
        <path
          d="M-15 22L0 -14L15 22Z"
          fill="url(#partyHat)"
          stroke="#E59866"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M-8 10L9 5" stroke="#FFF9EE" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M-11 17L12 13" stroke="#FFF9EE" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="0" cy="-16" r="5" fill="#63CFA4" />
      </g>

      {/* Round Head */}
      <ellipse
        cx="110"
        cy="98"
        rx="54"
        ry="44"
        fill="#FFFFFF"
        stroke="#E7D4C9"
        strokeWidth="3"
      />

      {/* Forehead Peach Tuft */}
      <ellipse cx="110" cy="64" rx="18" ry="8" fill="#FFE6DA" />
      <path d="M104 60L106 67M110 58L110 68M116 60L114 67" stroke="#F4B7A0" strokeWidth="2.2" strokeLinecap="round" />

      {/* Eyes */}
      {isExcited ? (
        <>
          <path
            d="M82 96C85 88 94 88 97 96"
            stroke="#4A3B38"
            strokeWidth="3.8"
            strokeLinecap="round"
          />
          <path
            d="M123 96C126 88 135 88 138 96"
            stroke="#4A3B38"
            strokeWidth="3.8"
            strokeLinecap="round"
          />
        </>
      ) : (
        <>
          <circle cx="89" cy="95" r="6.2" fill="#4A3B38" />
          <circle cx="87" cy="93" r="2.2" fill="#FFFFFF" />
          <circle cx="131" cy="95" r="6.2" fill="#4A3B38" />
          <circle cx="129" cy="93" r="2.2" fill="#FFFFFF" />
        </>
      )}

      {/* Rosy Cheeks */}
      <ellipse cx="74" cy="107" rx="10" ry="5.8" fill="#FFA694" opacity="0.52" />
      <ellipse cx="146" cy="107" rx="10" ry="5.8" fill="#FFA694" opacity="0.52" />

      {/* Cute Nose & Cat Smile */}
      <ellipse cx="110" cy="103" rx="3.4" ry="2.4" fill="#FF9984" />
      <path
        d="M102 108C104 113 109 113 110 107C111 113 116 113 118 108"
        stroke="#4A3B38"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Whiskers */}
      <path
        d="M52 99L65 101M50 108L64 107M168 99L155 101M170 108L156 107"
        stroke="#CBB4A9"
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* Peach Collar & Golden Bell */}
      <path
        d="M76 132C94 143 126 143 144 132"
        stroke="#FF8E72"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <circle cx="110" cy="142" r="9.5" fill="#F5C45E" stroke="#D79A2B" strokeWidth="2.2" />
      <circle cx="110" cy="143" r="2.3" fill="#B57A14" />
      <path d="M110 145V150" stroke="#B57A14" strokeWidth="2" strokeLinecap="round" />

      {/* Left Resting Paw */}
      <ellipse
        cx="78"
        cy="163"
        rx="14"
        ry="12"
        fill="#FFFFFF"
        stroke="#E7D4C9"
        strokeWidth="2.6"
      />

      {/* Right Waving Paw + Glowing 4-Leaf Clover */}
      <motion.g
        animate={{
          rotate: isExcited ? [-14, 14, -14] : [-7, 9, -7],
        }}
        transition={{
          duration: isExcited ? 0.65 : 2.1,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{ originX: '146px', originY: '148px' }}
      >
        <ellipse
          cx="154"
          cy="132"
          rx="13"
          ry="17"
          transform="rotate(24 154 132)"
          fill="#FFFFFF"
          stroke="#E7D4C9"
          strokeWidth="2.6"
        />
        {/* Clover Stem */}
        <path
          d="M161 124Q167 110 169 98"
          stroke="#43B389"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        {/* 4-Leaf Clover (clickable lucky charm) */}
        <g transform="translate(170 92)">
          <motion.g
            whileHover={onCloverClick ? { scale: 1.2, rotate: 10 } : undefined}
            whileTap={onCloverClick ? { scale: 0.9 } : undefined}
            onClick={
              onCloverClick
                ? (e) => {
                    e.stopPropagation();
                    onCloverClick();
                  }
                : undefined
            }
            className={onCloverClick ? 'cursor-pointer' : undefined}
            role={onCloverClick ? 'button' : undefined}
            aria-label={onCloverClick ? 'Chạm vào cỏ bốn lá may mắn' : undefined}
          >
            <circle cx="0" cy="0" r="22" fill="transparent" />
            <circle cx="-7" cy="-7" r="9" fill="#6CD3AB" />
            <circle cx="7" cy="-7" r="9" fill="#4EC297" />
            <circle cx="-7" cy="7" r="9" fill="#57C99F" />
            <circle cx="7" cy="7" r="9" fill="#7EE0B9" />
            <circle cx="0" cy="0" r="4" fill="#FFF6D6" />
          </motion.g>
        </g>
      </motion.g>

      {/* Little feet */}
      <ellipse cx="90" cy="190" rx="14" ry="8" fill="#FFFFFF" stroke="#E7D4C9" strokeWidth="2.4" />
      <ellipse cx="130" cy="190" rx="14" ry="8" fill="#FFFFFF" stroke="#E7D4C9" strokeWidth="2.4" />
    </motion.svg>
  );
}
