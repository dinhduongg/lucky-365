import { useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { Gift, Sparkles } from "lucide-react";
import { GiftBoxSvg } from "./illustrations/GiftBoxSvg";
import { playUnboxChime } from "../utils/soundEffects";

interface GiftUnboxStageProps {
  soundEnabled: boolean;
  onUnboxComplete: () => void;
}

export function GiftUnboxStage({
  soundEnabled,
  onUnboxComplete,
}: GiftUnboxStageProps) {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpenGift = () => {
    if (isOpening) return;
    setIsOpening(true);
    playUnboxChime(soundEnabled);

    const pastelColors = [
      "#FF8E72",
      "#52C49A",
      "#F5C45E",
      "#C3B1F5",
      "#FFA9C4",
      "#8CE0BF",
    ];

    confetti({
      particleCount: 85,
      spread: 80,
      origin: { y: 0.58 },
      colors: pastelColors,
      scalar: 1.05,
      ticks: 220,
    });

    window.setTimeout(() => {
      confetti({
        particleCount: 45,
        angle: 60,
        spread: 55,
        origin: { x: 0.12, y: 0.65 },
        colors: pastelColors,
      });
      confetti({
        particleCount: 45,
        angle: 120,
        spread: 55,
        origin: { x: 0.88, y: 0.65 },
        colors: pastelColors,
      });
    }, 180);

    window.setTimeout(() => {
      onUnboxComplete();
    }, 760);
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, y: -14 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="relative z-10 mx-auto flex min-h-[calc(100vh-5.5rem)] max-w-2xl flex-col items-center justify-center px-4 py-8 text-center"
    >
      {/* Birthday Tag Pill */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#F5DFC9] bg-white/85 px-4 py-1.5 text-sm font-bold text-[#C86E52] shadow-sm backdrop-blur-sm"
      >
        <Sparkles className="h-4 w-4 text-[#F5B942]" />
        <span>Quà Sinh Nhật Đặc Biệt</span>
      </motion.div>

      {/* Main Headline */}
      <h1 className="font-display text-3xl leading-tight font-bold tracking-tight text-[#4A3B38] sm:text-5xl">
        Thả lỏng vai một chút nhé
        <span className="mt-1.5 block bg-gradient-to-r from-[#F27557] via-[#E5A03D] to-[#3AA87F] bg-clip-text text-transparent">
          Gói May Mắn 100% Cả Năm
        </span>
      </h1>

      <p className="mt-4 max-w-lg text-base leading-relaxed font-medium text-[#7D6B66] sm:text-lg">
        Bên trong hộp quà anh gửi là chứng nhận bảo hành{" "}
        <strong className="font-bold text-[#4A3B38]">
          365 ngày an yên, nhẹ nhõm
        </strong>{" "}
        và tràn đầy vận may dành riêng cho tuổi mới của em.
      </p>

      {/* Interactive Gift Box */}
      <motion.button
        type="button"
        onClick={handleOpenGift}
        whileHover={
          isOpening ? undefined : { scale: 1.05, rotate: [-0.8, 0.8, 0] }
        }
        whileTap={isOpening ? undefined : { scale: 0.95 }}
        className="group relative my-6 cursor-pointer rounded-full p-2 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#FF8E72]/35"
        aria-label="Nhấn để mở hộp quà sinh nhật Gói May Mắn 100%"
      >
        <GiftBoxSvg
          isOpening={isOpening}
          className="h-56 w-56 sm:h-64 sm:w-64"
        />
        {!isOpening && (
          <motion.span
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute -bottom-1 left-1/2 -translate-x-1/2 rounded-full border border-[#F2E2D6] bg-white/92 px-3.5 py-1 text-xs font-bold whitespace-nowrap text-[#7D6B66] shadow-sm transition-colors group-hover:border-[#FF8E72]/50 group-hover:text-[#D4674C]"
          >
            Chạm vào hộp quà để mở 🎁
          </motion.span>
        )}
      </motion.button>

      {/* Primary CTA Button */}
      <motion.button
        type="button"
        onClick={handleOpenGift}
        disabled={isOpening}
        whileHover={isOpening ? undefined : { scale: 1.03, y: -2 }}
        whileTap={isOpening ? undefined : { scale: 0.97 }}
        className="mt-3 inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-gradient-to-r from-[#FF8E72] via-[#FF9F7E] to-[#F5B958] px-8 py-4 font-display text-lg font-bold text-white shadow-[0_14px_30px_-8px_rgba(242,117,87,0.52)] transition-shadow hover:shadow-[0_18px_36px_-8px_rgba(242,117,87,0.62)] disabled:cursor-wait disabled:opacity-85"
      >
        <Gift className="h-5 w-5" />
        <span>
          {isOpening ? "Đang mở gói may mắn..." : "Mở Quà Nhận May Mắn 100%"}
        </span>
      </motion.button>

      {/* <p className="mt-6 hidden text-xs font-semibold text-[#96837D] sm:block">
        Mẹo thư giãn: Em bấm vào những bong bóng cỏ 4 lá trôi xung quanh để nổ
        nhẹ xả stress nhé 🍀
      </p> */}
    </motion.section>
  );
}
