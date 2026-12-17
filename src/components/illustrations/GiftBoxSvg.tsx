import { motion } from 'framer-motion';

interface GiftBoxSvgProps {
  isOpening?: boolean;
  className?: string;
}

export function GiftBoxSvg({ isOpening = false, className = 'w-56 h-56' }: GiftBoxSvgProps) {
  return (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Hộp quà sinh nhật Gói May Mắn 100%"
    >
      <defs>
        <radialGradient id="giftGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF2C6" stopOpacity="0.95" />
          <stop offset="65%" stopColor="#FFDED4" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="boxBody" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF7EE" />
          <stop offset="100%" stopColor="#FFE4D6" />
        </linearGradient>
        <linearGradient id="boxLid" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFB099" />
          <stop offset="100%" stopColor="#FF8E72" />
        </linearGradient>
        <linearGradient id="mintRibbon" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#6FD5AE" />
          <stop offset="100%" stopColor="#46B88E" />
        </linearGradient>
      </defs>

      {/* Soft Aura */}
      <circle cx="120" cy="130" r="102" fill="url(#giftGlow)" />

      {/* Floor Shadow */}
      <ellipse cx="120" cy="208" rx="68" ry="12" fill="#E3C4B8" opacity="0.5" />

      {/* Light Burst when opening */}
      {isOpening && (
        <motion.g
          initial={{ opacity: 0, scale: 0.4 }}
          animate={{ opacity: [0, 1, 0.85], scale: [0.5, 1.35, 1.5] }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          style={{ originX: '120px', originY: '108px' }}
        >
          <path
            d="M120 110L74 36M120 110L120 22M120 110L166 36M120 110L48 68M120 110L192 68"
            stroke="#F5C45E"
            strokeWidth="5"
            strokeLinecap="round"
            opacity="0.8"
          />
          <circle cx="120" cy="88" r="30" fill="#FFF7D4" opacity="0.85" />
        </motion.g>
      )}

      {/* Box Base */}
      <g>
        <rect
          x="52"
          y="108"
          width="136"
          height="96"
          rx="20"
          fill="url(#boxBody)"
          stroke="#F0C9B8"
          strokeWidth="3"
        />
        {/* Cute polka dots on box */}
        <circle cx="74" cy="136" r="5" fill="#FFD1C2" opacity="0.65" />
        <circle cx="88" cy="176" r="4" fill="#A6E3CA" opacity="0.65" />
        <circle cx="164" cy="134" r="4.5" fill="#F8D688" opacity="0.7" />
        <circle cx="158" cy="178" r="5.5" fill="#FFD1C2" opacity="0.65" />

        {/* Vertical Ribbon */}
        <rect x="108" y="108" width="24" height="96" fill="url(#mintRibbon)" />
        {/* Inner shadow below lid */}
        <rect x="54" y="108" width="132" height="10" rx="4" fill="#E8B7A6" opacity="0.35" />

        {/* Cute Hanging Tag "100%" */}
        <motion.g
          animate={{ rotate: [-4, 4, -4] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          style={{ originX: '132px', originY: '122px' }}
        >
          <path d="M130 114L148 134" stroke="#E0A545" strokeWidth="2.2" strokeLinecap="round" />
          <rect
            x="138"
            y="130"
            width="48"
            height="28"
            rx="10"
            transform="rotate(8 138 130)"
            fill="#FFF7DA"
            stroke="#F2C261"
            strokeWidth="2"
          />
          <text
            x="160"
            y="151"
            textAnchor="middle"
            fill="#B5781A"
            fontSize="12"
            fontWeight="700"
            fontFamily="Quicksand, sans-serif"
            transform="rotate(8 160 151)"
          >
            100%
          </text>
        </motion.g>
      </g>

      {/* Box Lid + Bow (lifts up when opening) */}
      <motion.g
        animate={
          isOpening
            ? { y: -54, rotate: -14, opacity: 0.9 }
            : { y: [0, -3, 0], rotate: [0, -1.2, 1.2, 0] }
        }
        transition={
          isOpening
            ? { type: 'spring', stiffness: 180, damping: 14 }
            : { duration: 2.6, repeat: Infinity, ease: 'easeInOut' }
        }
        style={{ originX: '120px', originY: '98px' }}
      >
        {/* Lid */}
        <rect
          x="42"
          y="80"
          width="156"
          height="36"
          rx="14"
          fill="url(#boxLid)"
          stroke="#E97B5E"
          strokeWidth="2.5"
        />
        {/* Ribbon Strip on Lid */}
        <rect x="108" y="80" width="24" height="36" fill="url(#mintRibbon)" />

        {/* Fluffy Mint Bow */}
        <path
          d="M118 82C102 52 72 52 74 72C76 86 102 84 118 82Z"
          fill="#6FD5AE"
          stroke="#42B086"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="M122 82C138 52 168 52 166 72C164 86 138 84 122 82Z"
          fill="#58C89E"
          stroke="#42B086"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Center Clover Knot */}
        <circle cx="120" cy="79" r="10" fill="#FFF6D6" stroke="#42B086" strokeWidth="2.5" />
        <circle cx="117" cy="76" r="3" fill="#52C49A" />
        <circle cx="123" cy="76" r="3" fill="#52C49A" />
        <circle cx="117" cy="82" r="3" fill="#52C49A" />
        <circle cx="123" cy="82" r="3" fill="#52C49A" />
      </motion.g>

      {/* Ambient Sparkles */}
      <motion.g
        animate={{ opacity: [0.4, 1, 0.4], scale: [0.88, 1.12, 0.88] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        style={{ originX: '120px', originY: '120px' }}
      >
        <path d="M40 58L43 50L46 58L54 61L46 64L43 72L40 64L32 61L40 58Z" fill="#F5C45E" />
        <path d="M192 52L194.5 46L197 52L203 54.5L197 57L194.5 63L192 57L186 54.5L192 52Z" fill="#63CFA4" />
        <circle cx="204" cy="144" r="4" fill="#FFA48E" />
        <circle cx="34" cy="156" r="3.5" fill="#F5C45E" />
      </motion.g>
    </svg>
  );
}
