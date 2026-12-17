import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Coins,
  Compass,
  Heart,
  Moon,
  Sparkles,
  Sun,
} from "lucide-react";
import {
  LUCK_PERKS,
  type LuckPerk,
  type PerkIconKey,
} from "../data/luckContent";
import { playPop } from "../utils/soundEffects";

interface LuckPerksGridProps {
  soundEnabled: boolean;
}

function PerkIcon({ icon }: { icon: PerkIconKey }) {
  const cls = "h-5 w-5";
  switch (icon) {
    case "heart":
      return <Heart className={cls} />;
    case "sparkles":
      return <Sparkles className={cls} />;
    case "moon":
      return <Moon className={cls} />;
    case "coins":
      return <Coins className={cls} />;
    case "compass":
      return <Compass className={cls} />;
    case "sun":
      return <Sun className={cls} />;
  }
}

export function LuckPerksGrid({ soundEnabled }: LuckPerksGridProps) {
  const [boostCounts, setBoostCounts] = useState<Record<string, number>>({});
  const [activeNotice, setActiveNotice] = useState<{
    id: string;
    text: string;
  } | null>(null);

  const handleBoostPerk = (perk: LuckPerk) => {
    playPop(soundEnabled);
    setBoostCounts((prev) => ({
      ...prev,
      [perk.id]: (prev[perk.id] ?? 0) + 1,
    }));
    setActiveNotice({ id: perk.id, text: perk.boostMessage });
  };

  return (
    <section
      aria-labelledby="perks-heading"
      className="mx-auto mt-14 max-w-5xl"
    >
      <div className="mb-7 text-center">
        {/* <span className="inline-block rounded-full bg-[#FFF0EA] px-3.5 py-1 text-xs font-bold text-[#D4674C]">
          Anh đã thanh toán 100% bằng yêu thương
        </span> */}
        <h2
          id="perks-heading"
          className="mt-2 font-display text-2xl font-bold text-[#4A3B38] sm:text-3xl"
        >
          6 Quyền Lợi Cụ Thể Trong Gói May Mắn Cả Năm
        </h2>
        {/* <p className="mx-auto mt-1.5 max-w-xl text-sm font-medium text-[#7D6B66]">
          Em bấm vào bất kỳ quyền lợi nào đang cần nhất hôm nay để nhận thêm 1
          liều buff tức thì nhé 🍀
        </p> */}
      </div>

      {/* Live Boost Toast */}
      <div className="mb-5 flex min-h-10 items-center justify-center">
        <AnimatePresence mode="wait">
          {activeNotice ? (
            <motion.div
              key={`${activeNotice.id}-${boostCounts[activeNotice.id]}`}
              initial={{ opacity: 0, y: 8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6 }}
              className="inline-flex items-center gap-2 rounded-full border border-[#D4EFE3] bg-white/95 px-5 py-2 text-sm font-bold text-[#377D60] shadow-sm"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#4EC297]" />
              <span>{activeNotice.text}</span>
            </motion.div>
          ) : (
            <span className="text-xs font-semibold text-[#9B8983]">
              Tất cả 6 quyền lợi đều ở trạng thái sẵn sàng phục vụ em suốt 365
              ngày
            </span>
          )}
        </AnimatePresence>
      </div>

      {/* Bento Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {LUCK_PERKS.map((perk, idx) => {
          const count = boostCounts[perk.id] ?? 0;
          return (
            <motion.button
              key={perk.id}
              type="button"
              onClick={() => handleBoostPerk(perk)}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.06 * idx, duration: 0.4 }}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.97 }}
              className={`pastel-card group flex cursor-pointer flex-col justify-between rounded-3xl p-5 text-left transition-colors ${perk.surfaceClass}`}
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-2xl transition-transform group-hover:scale-110 ${perk.iconBgClass}`}
                  >
                    <PerkIcon icon={perk.icon} />
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${perk.badgeClass}`}
                  >
                    {perk.tag}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-lg font-bold text-[#4A3B38]">
                  {perk.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed font-medium text-[#7D6B66]">
                  {perk.description}
                </p>
              </div>

              <div className="mt-5">
                <div className="mb-1.5 flex items-center justify-between text-xs font-bold">
                  <span className="text-[#8E7C76]">
                    {count > 0 ? `Đã buff thêm ×${count}` : "Hiệu lực cả năm"}
                  </span>
                  <span className="text-[#37A77E]">100%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-[#F3EAE3]">
                  <div
                    className={`h-full w-full rounded-full bg-gradient-to-r ${perk.barClass}`}
                  />
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
