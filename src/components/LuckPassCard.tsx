import { useEffect, useRef, useState, type MouseEvent, type PointerEvent } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import confetti from "canvas-confetti";
import {
  CalendarCheck2,
  Check,
  Download,
  Pencil,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import type { ValidityWindow } from "../data/luckContent";
import { LuckyMascot } from "./illustrations/LuckyMascot";
import { exportLuckCardPng } from "../utils/exportLuckCard";
import {
  playActivateFanfare,
  playCatMeowChime,
  playCatPurr,
  playCloverSparkle,
  playPop,
} from "../utils/soundEffects";

interface LuckPassCardProps {
  recipientName: string;
  onChangeName: (name: string) => void;
  activated: boolean;
  onActivate: () => void;
  validity: ValidityWindow;
  luckTaps: number;
  soundEnabled: boolean;
}

export function LuckPassCard({
  recipientName,
  onChangeName,
  activated,
  onActivate,
  validity,
  luckTaps,
  soundEnabled,
}: LuckPassCardProps) {
  const [isEditingName, setIsEditingName] = useState(false);
  const [draftName, setDraftName] = useState(recipientName);
  const [isExporting, setIsExporting] = useState(false);
  const [exportDone, setExportDone] = useState(false);
  const [pettingCat, setPettingCat] = useState(false);
  const [mascotNote, setMascotNote] = useState<string | null>(null);

  const lastStrokeRef = useRef(0);
  const lastPosRef = useRef<{ x: number; y: number } | null>(null);
  const strokeDistRef = useRef(0);
  const petTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (petTimerRef.current) window.clearTimeout(petTimerRef.current);
    };
  }, []);

  const flashMascotReaction = (note: string) => {
    setPettingCat(true);
    setMascotNote(note);
    if (petTimerRef.current) window.clearTimeout(petTimerRef.current);
    petTimerRef.current = window.setTimeout(() => {
      setPettingCat(false);
      setMascotNote(null);
    }, 1000);
  };

  const handleCardCatStroke = (e: PointerEvent<HTMLDivElement>) => {
    const prev = lastPosRef.current;
    lastPosRef.current = { x: e.clientX, y: e.clientY };
    if (!prev) return;

    strokeDistRef.current += Math.hypot(e.clientX - prev.x, e.clientY - prev.y);
    const now = Date.now();
    if (strokeDistRef.current >= 28 && now - lastStrokeRef.current >= 680) {
      strokeDistRef.current = 0;
      lastStrokeRef.current = now;
      playCatPurr(soundEnabled);
      flashMascotReaction("Gừ gừ~ 🐾");
    }
  };

  const handleCardCatLeave = () => {
    lastPosRef.current = null;
    strokeDistRef.current = 0;
  };

  const handleCardCatClick = () => {
    playCatMeowChime(soundEnabled);
    flashMascotReaction("Meow~ 💛");
  };

  const handleCardCloverClick = () => {
    playCloverSparkle(soundEnabled);
  };

  // Subtle 3D tilt physics
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(mouseY, [0, 1], [5, -5]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-6, 6]), {
    stiffness: 180,
    damping: 22,
  });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  const triggerPastelConfetti = () => {
    const colors = [
      "#52C49A",
      "#FF8E72",
      "#F5C45E",
      "#A8E6CF",
      "#FFD1DC",
      "#C8B6F5",
    ];
    confetti({
      particleCount: 95,
      spread: 85,
      origin: { y: 0.55 },
      colors,
      ticks: 240,
    });
    window.setTimeout(() => {
      confetti({
        particleCount: 40,
        angle: 65,
        spread: 60,
        origin: { x: 0.15, y: 0.65 },
        colors,
      });
      confetti({
        particleCount: 40,
        angle: 115,
        spread: 60,
        origin: { x: 0.85, y: 0.65 },
        colors,
      });
    }, 180);
  };

  const handleActivateClick = () => {
    playActivateFanfare(soundEnabled);
    triggerPastelConfetti();
    if (!activated) {
      onActivate();
    }
  };

  const handleStartEdit = () => {
    setDraftName(recipientName);
    setIsEditingName(true);
    playPop(soundEnabled);
  };

  const handleSaveName = () => {
    const trimmed = draftName.trim();
    onChangeName(trimmed || "Lê Xuân Nhật Quang");
    setIsEditingName(false);
    playPop(soundEnabled);
  };

  const handleDownloadPng = async () => {
    if (isExporting) return;
    setIsExporting(true);
    playPop(soundEnabled);
    try {
      await exportLuckCardPng({
        recipientName,
        activated,
        validity,
        luckTaps,
      });
      setExportDone(true);
      window.setTimeout(() => setExportDone(false), 2600);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <section aria-labelledby="luck-pass-heading" className="mx-auto max-w-4xl">
      {/* Intro Header */}
      <div className="mb-7 text-center">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#D4EFE3] bg-[#EFFBF6] px-4 py-1 text-xs font-bold text-[#2F8F6B] sm:text-sm">
          <ShieldCheck className="h-4 w-4 text-[#4EC297]" />
          <span>Chứng Nhận Quà Sinh Nhật Chính Thức • Bảo Hành 365 Ngày</span>
        </div>
        <h1
          id="luck-pass-heading"
          className="font-display text-3xl font-bold text-[#4A3B38] sm:text-4xl"
        >
          Chúc Mừng Sinh Nhật! Gói May Mắn 100% Đã Về Tay
        </h1>
        <p className="mx-auto mt-2.5 max-w-xl text-sm font-medium text-[#7D6B66] sm:text-base">
          Mỗi ngày đều nhẹ nhàng, gặp chuyện lành và luôn có thật nhiều lý do để
          mỉm cười.
        </p>
      </div>

      {/* 3D Tilt Certificate Card */}
      <div style={{ perspective: 1200 }}>
        <motion.div
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          className="pastel-card relative overflow-hidden rounded-[2rem] p-5 sm:p-8"
        >
          {/* Soft Pastel Holographic Sheen Overlay */}
          <div className="holo-sheen pointer-events-none absolute inset-0 opacity-60" />

          {/* Dashed Inner Gold Frame */}
          <div className="pointer-events-none absolute inset-3 rounded-[1.5rem] border border-dashed border-[#F5C45E]/55 sm:inset-4" />

          <div className="relative z-10">
            {/* Top Meta Row */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F3E6DC]/90 pb-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#F5D68E] bg-[#FFF7DC] px-3.5 py-1 text-xs font-bold tracking-wide text-[#A97118]">
                <Sparkles className="h-3.5 w-3.5 text-[#E5A93B]" />
                <span>VIP LUCK PASS • BẢO HÀNH 365 NGÀY</span>
              </div>
              <span className="font-mono text-xs font-semibold tracking-wider text-[#8C7A74]">
                {validity.serialCode}
              </span>
            </div>

            {/* Card Body Grid */}
            <div className="mt-6 grid items-center gap-6 md:grid-cols-[1.35fr_0.85fr]">
              {/* Left Info Column */}
              <div className="space-y-5">
                <div>
                  <h2 className="font-display text-2xl font-bold text-[#4A3B38] sm:text-3xl">
                    Gói May Mắn 100% Cả Năm
                  </h2>
                  <p className="mt-1 text-sm font-semibold text-[#E07A5F]">
                    Phiên bản Chữa Lành & An Yên • Tự động gia hạn nụ cười mỗi
                    sáng
                  </p>
                </div>

                {/* Editable Recipient Name Plate */}
                <div className="rounded-2xl border border-[#F2E3D8] bg-[#FFFBF5]/90 p-3.5 sm:p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold tracking-wider text-[#8E7C76] uppercase">
                      Dành tặng
                    </span>
                    {!isEditingName && (
                      <button
                        type="button"
                        onClick={handleStartEdit}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-white px-2.5 py-1 text-xs font-bold text-[#7D6B66] shadow-xs transition-colors hover:bg-[#FFF0EA] hover:text-[#D4674C]"
                        title="Đổi tên in lên thẻ kỷ niệm"
                      >
                        <Pencil className="h-3 w-3" />
                        <span>Đổi tên in thẻ</span>
                      </button>
                    )}
                  </div>

                  {isEditingName ? (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        handleSaveName();
                      }}
                      className="mt-2 flex items-center gap-2"
                    >
                      <input
                        type="text"
                        value={draftName}
                        maxLength={28}
                        autoFocus
                        onChange={(e) => setDraftName(e.target.value)}
                        placeholder="Nhập tên của em..."
                        className="w-full rounded-xl border border-[#EBCBB8] bg-white px-3 py-1.5 font-display text-lg font-bold text-[#4A3B38] focus:border-[#FF8E72] focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-xl bg-[#4EC297] px-3.5 py-2 text-xs font-bold text-white shadow-xs hover:bg-[#3EA981]"
                      >
                        <Check className="h-4 w-4" />
                        <span>Lưu</span>
                      </button>
                    </form>
                  ) : (
                    <p className="mt-1 truncate font-display text-xl font-bold text-[#4A3B38] sm:text-2xl">
                      {recipientName}
                    </p>
                  )}
                </div>

                {/* Luck Meter 99% -> 100% MAXED */}
                <div>
                  <div className="mb-1.5 flex items-center justify-between text-xs font-bold sm:text-sm">
                    <span className="text-[#6E5D58]">
                      Chỉ số may mắn trọn năm
                    </span>
                    <span
                      className={
                        activated ? "text-[#2F8F6B]" : "text-[#D68924]"
                      }
                    >
                      {activated ? "100% MAXED ✨" : "99% — Chờ bấm kích hoạt!"}
                    </span>
                  </div>
                  <div className="h-4 overflow-hidden rounded-full bg-[#F3EAE3] p-0.5 shadow-inner">
                    <motion.div
                      initial={false}
                      animate={{ width: activated ? "100%" : "92%" }}
                      transition={{
                        type: "spring",
                        stiffness: 90,
                        damping: 18,
                      }}
                      className="relative h-full rounded-full bg-gradient-to-r from-[#4EC297] via-[#7ADCB5] to-[#F5C45E]"
                    >
                      {activated && (
                        <motion.div
                          animate={{ x: ["-100%", "200%"] }}
                          transition={{
                            duration: 2.2,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                          className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/60 to-transparent"
                        />
                      )}
                    </motion.div>
                  </div>
                  <p className="mt-1.5 text-xs font-medium text-[#8C7A74]">
                    {activated
                      ? "Đã khóa cứng mức 100% may mắn — vận xui tự động bị chặn ở ngoài cửa!"
                      : "Chỉ còn 1% cuối cùng để khóa cứng gói may mắn 100% cho 365 ngày tới."}
                  </p>
                </div>

                {/* 365-Day Validity Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#D4EFE3] bg-[#F3FBF7] px-4 py-3">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#3EA981] shadow-xs">
                      <CalendarCheck2 className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-[11px] font-bold tracking-wide text-[#2F8F6B] uppercase">
                        Hiệu lực bảo hành (365 ngày)
                      </div>
                      <div className="font-mono text-xs font-semibold text-[#4A3B38] sm:text-sm">
                        {validity.startFormatted} → {validity.endFormatted}
                      </div>
                    </div>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                      activated
                        ? "bg-[#DFF7EC] text-[#267B5A]"
                        : "bg-[#FFF5D6] text-[#B27718]"
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        activated
                          ? "animate-pulse bg-[#37A77E]"
                          : "bg-[#E5A93B]"
                      }`}
                    />
                    {activated
                      ? `Đang bảo vệ em (${validity.daysLeft}/365 ngày)`
                      : "Sẵn sàng kích hoạt"}
                  </span>
                </div>
              </div>

              {/* Right Mascot + Wax Seal Column */}
              <div
                onClick={handleCardCatClick}
                onPointerMove={handleCardCatStroke}
                onPointerLeave={handleCardCatLeave}
                title="Vuốt mèo hoặc chạm vào cỏ bốn lá nhé 🐾🍀"
                className="relative flex cursor-grab flex-col items-center justify-center rounded-3xl border border-[#F4E6DC]/80 bg-gradient-to-b from-[#FFFDF9] to-[#FFF4EC]/75 p-4 active:cursor-grabbing"
              >
                <AnimatePresence>
                  {mascotNote && (
                    <motion.span
                      key={mascotNote}
                      initial={{ opacity: 0, y: 6, scale: 0.85 }}
                      animate={{ opacity: 1, y: -6, scale: 1 }}
                      exit={{ opacity: 0, y: -18 }}
                      className="pointer-events-none absolute top-3 z-20 rounded-full border border-[#F3E2D7] bg-white/95 px-3 py-1 text-xs font-bold text-[#D4674C] shadow-sm"
                    >
                      {mascotNote}
                    </motion.span>
                  )}
                </AnimatePresence>

                <LuckyMascot
                  mood={pettingCat ? "happy" : activated ? "celebrating" : "idle"}
                  className="h-44 w-44 sm:h-48 sm:w-48"
                  onCloverClick={handleCardCloverClick}
                />

                {/* Wax Seal Stamp */}
                <motion.div
                  initial={false}
                  animate={
                    activated
                      ? { scale: 1, rotate: -8, opacity: 1 }
                      : { scale: 0.9, rotate: -4, opacity: 0.72 }
                  }
                  transition={{ type: "spring", stiffness: 260, damping: 16 }}
                  className={`mt-1 flex items-center gap-2 rounded-full border-2 border-dashed px-4 py-1.5 text-xs font-extrabold tracking-wide shadow-sm ${
                    activated
                      ? "border-white/90 bg-[#4EC297] text-white shadow-[#4EC297]/30"
                      : "border-[#E7BA5A] bg-[#FFF5D6] text-[#A87019]"
                  }`}
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>
                    {activated
                      ? "ĐÃ KÍCH HOẠT • 100% MAX"
                      : "CHỜ KÍCH HOẠT 100%"}
                  </span>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Primary Action Buttons */}
      <div className="mt-6 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
        <motion.button
          type="button"
          onClick={handleActivateClick}
          whileHover={{ scale: 1.03, y: -2 }}
          whileTap={{ scale: 0.97 }}
          className={`inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full px-7 py-3.5 font-display text-base font-bold text-white shadow-lg transition-all sm:w-auto ${
            activated
              ? "bg-gradient-to-r from-[#4EC297] to-[#6FD5AE] shadow-[#4EC297]/30"
              : "bg-gradient-to-r from-[#FF8E72] via-[#FF9E7D] to-[#F5B958] shadow-[#FF8E72]/35"
          }`}
        >
          <Sparkles className="h-5 w-5" />
          <span>
            {activated
              ? "Đã Kích Hoạt 100% • Bắn Pháo Ăn Mừng 🎉"
              : "Kích Hoạt Gói May Mắn 100% Ngay"}
          </span>
        </motion.button>

        <motion.button
          type="button"
          onClick={handleDownloadPng}
          disabled={isExporting}
          whileHover={{ scale: 1.03, y: -2 }}
          whileTap={{ scale: 0.97 }}
          className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border-2 border-[#EFE0D5] bg-white/92 px-6 py-3.5 font-display text-base font-bold text-[#5A4945] shadow-sm transition-colors hover:border-[#FF8E72]/50 hover:bg-[#FFF9F4] disabled:opacity-70 sm:w-auto"
        >
          {exportDone ? (
            <>
              <Check className="h-5 w-5 text-[#3EA981]" />
              <span className="text-[#2F8F6B]">Đã tải ảnh thẻ kỷ niệm!</span>
            </>
          ) : (
            <>
              <Download className="h-5 w-5 text-[#F27557]" />
              <span>
                {isExporting
                  ? "Đang tạo ảnh thẻ..."
                  : "Tải Ảnh Thẻ Kỷ Niệm (.PNG)"}
              </span>
            </>
          )}
        </motion.button>
      </div>
    </section>
  );
}
