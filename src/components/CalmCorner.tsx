import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Pause, Play, Sparkles, Wind } from "lucide-react";
import { MASCOT_WISHES } from "../data/luckContent";
import { LuckyMascot } from "./illustrations/LuckyMascot";
import { playMascotChime, playPop } from "../utils/soundEffects";

interface CalmCornerProps {
  luckTaps: number;
  onPetMascot: () => void;
  soundEnabled: boolean;
}

const BREATH_PHASES = [
  {
    label: "Hít vào bình yên...",
    seconds: 4,
    scale: 1.24,
    ringColor: "from-[#8BE2C0] to-[#B9F0D9]",
  },
  {
    label: "Giữ nhẹ một chút...",
    seconds: 2,
    scale: 1.24,
    ringColor: "from-[#F9D689] to-[#FFE7B3]",
  },
  {
    label: "Thở ra hết muộn phiền...",
    seconds: 4,
    scale: 0.86,
    ringColor: "from-[#FFB6A0] to-[#FFD8CB]",
  },
] as const;

export function CalmCorner({
  luckTaps,
  onPetMascot,
  soundEnabled,
}: CalmCornerProps) {
  const [breathingActive, setBreathingActive] = useState(true);
  const [breathState, setBreathState] = useState<{
    phaseIndex: number;
    secondsLeft: number;
  }>({
    phaseIndex: 0,
    secondsLeft: BREATH_PHASES[0].seconds,
  });

  const [wishIndex, setWishIndex] = useState(0);
  const [catMood, setCatMood] = useState<"idle" | "happy">("idle");

  useEffect(() => {
    if (!breathingActive) return;

    const timer = window.setInterval(() => {
      setBreathState((prev) => {
        if (prev.secondsLeft > 1) {
          return { ...prev, secondsLeft: prev.secondsLeft - 1 };
        }
        const nextIdx = (prev.phaseIndex + 1) % BREATH_PHASES.length;
        return {
          phaseIndex: nextIdx,
          secondsLeft: BREATH_PHASES[nextIdx].seconds,
        };
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [breathingActive]);

  const currentPhase = BREATH_PHASES[breathState.phaseIndex];
  const { secondsLeft } = breathState;

  const handleToggleBreath = () => {
    playPop(soundEnabled);
    setBreathingActive((prev) => !prev);
  };

  const handlePet = () => {
    playMascotChime(soundEnabled);
    onPetMascot();
    setCatMood("happy");
    setWishIndex((prev) => {
      let next = Math.floor(Math.random() * MASCOT_WISHES.length);
      if (next === prev) next = (prev + 1) % MASCOT_WISHES.length;
      return next;
    });
    window.setTimeout(() => setCatMood("idle"), 950);
  };

  return (
    <section
      aria-labelledby="calm-corner-heading"
      className="mx-auto mt-14 max-w-5xl"
    >
      <div className="mb-6 text-center">
        <h2
          id="calm-corner-heading"
          className="font-display text-2xl font-bold text-[#4A3B38] sm:text-3xl"
        >
          Góc Nhỏ Giải Tỏa Căng Thẳng & Nạp Vận May
        </h2>
        <p className="mt-1.5 text-sm font-medium text-[#7D6B66]">
          Mỗi khi thấy hơi mệt, em dừng lại đây 10 giây thở nhẹ và xoa đầu mèo
          thần tài nhé
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {/* Card 1: 4-Second Soothing Breath Orb */}
        <div className="pastel-card flex flex-col items-center justify-between rounded-[2rem] p-6 text-center">
          <div className="flex w-full items-center justify-between">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#E9F9F2] px-3 py-1 text-xs font-bold text-[#2F8F6B]">
              <Wind className="h-3.5 w-3.5" />
              <span>Nhịp thở chữa lành 4-2-4</span>
            </div>
            <button
              type="button"
              onClick={handleToggleBreath}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#EFE0D5] bg-white px-3 py-1 text-xs font-bold text-[#6E5D58] transition-colors hover:bg-[#FFF5EE]"
            >
              {breathingActive ? (
                <>
                  <Pause className="h-3.5 w-3.5" />
                  <span>Tạm dừng</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" />
                  <span>Tiếp tục</span>
                </>
              )}
            </button>
          </div>

          {/* Animated Breathing Circle */}
          <div className="relative my-7 flex h-44 w-44 items-center justify-center">
            <motion.div
              animate={{
                scale: breathingActive ? currentPhase.scale * 1.12 : 1,
                opacity: breathingActive ? 0.35 : 0.2,
              }}
              transition={{ duration: currentPhase.seconds, ease: "easeInOut" }}
              className={`absolute h-36 w-36 rounded-full bg-gradient-to-br ${currentPhase.ringColor} blur-md`}
            />
            <motion.div
              animate={{
                scale: breathingActive ? currentPhase.scale : 1,
              }}
              transition={{ duration: currentPhase.seconds, ease: "easeInOut" }}
              className={`relative flex h-32 w-32 flex-col items-center justify-center rounded-full border-2 border-white/90 bg-gradient-to-br ${currentPhase.ringColor} shadow-[0_12px_28px_rgba(78,194,151,0.22)]`}
            >
              <span className="font-display text-3xl font-bold text-white drop-shadow-xs">
                {breathingActive ? secondsLeft : "🌿"}
              </span>
              <span className="text-[11px] font-bold text-white/95">
                {breathingActive ? "giây" : "đang nghỉ"}
              </span>
            </motion.div>
          </div>

          <div className="min-h-12">
            <p className="font-display text-lg font-bold text-[#4A3B38]">
              {breathingActive
                ? currentPhase.label
                : "Bấm Tiếp tục bất cứ lúc nào"}
            </p>
            <p className="mt-0.5 text-xs font-medium text-[#8C7A74]">
              Chỉ cần 3 nhịp thở sâu là tâm trí đã dịu đi rất nhiều rồi
            </p>
          </div>
        </div>

        {/* Card 2: Pet the Lucky Mascot for Instant Wishes */}
        <div className="pastel-card flex flex-col items-center justify-between rounded-[2rem] p-6 text-center">
          <div className="flex w-full items-center justify-between">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#FFF4E8] px-3 py-1 text-xs font-bold text-[#C86E52]">
              <Sparkles className="h-3.5 w-3.5 text-[#F5B942]" />
              <span>Trạm Xoa Đầu Mèo Buff Luck</span>
            </div>
            <span className="rounded-full bg-[#FFF7DC] px-3 py-1 font-mono text-xs font-bold text-[#A97118]">
              +{luckTaps} lượt buff
            </span>
          </div>

          {/* Interactive Mascot Button */}
          <motion.button
            type="button"
            onClick={handlePet}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.93 }}
            className="group relative my-2 cursor-pointer rounded-full p-1 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#4EC297]/30"
            aria-label="Xoa đầu Mèo Thần Tài để nhận thêm lời chúc may mắn"
          >
            <LuckyMascot mood={catMood} className="h-40 w-40" />
            <span className="pointer-events-none absolute -bottom-1 left-1/2 -translate-x-1/2 rounded-full border border-[#F2E2D7] bg-white/95 px-3 py-0.5 text-[11px] font-bold whitespace-nowrap text-[#7D6B66] shadow-xs group-hover:text-[#D4674C]">
              Bấm xoa đầu mèo 🐾
            </span>
          </motion.button>

          {/* Speech Bubble Wish */}
          <div className="mt-4 w-full rounded-2xl border border-[#F2E4D9] bg-[#FFFBF5] px-4 py-3.5">
            <AnimatePresence mode="wait">
              <motion.p
                key={wishIndex}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
                className="text-sm leading-relaxed font-semibold text-[#5A4945]"
              >
                “{MASCOT_WISHES[wishIndex]}”
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
