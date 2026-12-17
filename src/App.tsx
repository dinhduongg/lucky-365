import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Gift, RotateCcw, Volume2, VolumeX } from "lucide-react";
import { AmbientSky } from "./components/AmbientSky";
import { CalmCorner } from "./components/CalmCorner";
import { GiftUnboxStage } from "./components/GiftUnboxStage";
import { LuckPassCard } from "./components/LuckPassCard";
import { LuckPerksGrid } from "./components/LuckPerksGrid";
import { getValidityWindow } from "./data/luckContent";
import { playCloverSparkle, playPop } from "./utils/soundEffects";

const STORAGE_KEY = "buff-luck-state-v1";

interface PersistedState {
  unboxed: boolean;
  activated: boolean;
  activatedAt?: string;
  recipientName: string;
  luckTaps: number;
  soundEnabled: boolean;
}

const DEFAULT_STATE: PersistedState = {
  unboxed: false,
  activated: false,
  recipientName: "Lê Xuân Nhật Quang",
  luckTaps: 0,
  soundEnabled: true,
};

function loadState(): PersistedState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    const savedName =
      typeof parsed.recipientName === "string" && parsed.recipientName.trim()
        ? parsed.recipientName
        : DEFAULT_STATE.recipientName;
    return {
      ...DEFAULT_STATE,
      ...parsed,
      recipientName:
        savedName === "Chủ Nhân May Mắn"
          ? DEFAULT_STATE.recipientName
          : savedName,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export default function App() {
  const [state, setState] = useState<PersistedState>(loadState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota / private mode issues
    }
  }, [state]);

  const validity = useMemo(
    () => getValidityWindow(state.activatedAt),
    [state.activatedAt],
  );

  const toggleSound = () => {
    setState((prev) => {
      const next = !prev.soundEnabled;
      if (next) playPop(true);
      return { ...prev, soundEnabled: next };
    });
  };

  const handleUnboxComplete = () => {
    setState((prev) => ({ ...prev, unboxed: true }));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleActivate = () => {
    setState((prev) => ({
      ...prev,
      activated: true,
      activatedAt: prev.activatedAt ?? new Date().toISOString(),
    }));
  };

  const handleChangeName = (name: string) => {
    setState((prev) => ({ ...prev, recipientName: name }));
  };

  const handlePetMascot = () => {
    setState((prev) => ({ ...prev, luckTaps: prev.luckTaps + 1 }));
  };

  const handleRewrapGift = () => {
    playPop(state.soundEnabled);
    setState((prev) => ({ ...prev, unboxed: false }));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <AmbientSky soundEnabled={state.soundEnabled} />

      {/* Minimal Floating Top Navigation */}
      <header className="relative z-20 mx-auto flex max-w-5xl items-center justify-between px-4 pt-4 pb-2 sm:px-6">
        <motion.button
          type="button"
          onClick={() => playCloverSparkle(state.soundEnabled)}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.94 }}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#F2E3D8] bg-white/80 px-3.5 py-1.5 shadow-xs backdrop-blur-md transition-colors hover:border-[#BEE8D8] hover:bg-white"
          title="Chạm cỏ bốn lá để nghe chuông may mắn 🍀"
        >
          <span
            className="flex h-6 w-6 items-center justify-center rounded-full bg-[#E9F9F2] text-sm"
            aria-hidden="true"
          >
            🍀
          </span>
          <span className="font-display text-sm font-bold text-[#4A3B38]">
            Gói May Mắn 100%
          </span>
        </motion.button>

        <div className="flex items-center gap-2">
          {state.unboxed && (
            <button
              type="button"
              onClick={handleRewrapGift}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#F2E3D8] bg-white/85 px-3.5 py-1.5 text-xs font-bold text-[#6E5D58] shadow-xs backdrop-blur-md transition-colors hover:border-[#FF8E72]/50 hover:text-[#D4674C]"
              title="Đóng gói xem lại hiệu ứng mở quà"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Mở lại hộp quà</span>
            </button>
          )}

          <button
            type="button"
            onClick={toggleSound}
            aria-label={
              state.soundEnabled
                ? "Tắt âm thanh dịu nhẹ"
                : "Bật âm thanh dịu nhẹ"
            }
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#F2E3D8] bg-white/85 px-3 py-1.5 text-xs font-bold text-[#6E5D58] shadow-xs backdrop-blur-md transition-colors hover:bg-white"
            title={
              state.soundEnabled ? "Âm thanh đang bật" : "Âm thanh đang tắt"
            }
          >
            {state.soundEnabled ? (
              <Volume2 className="h-4 w-4 text-[#4EC297]" />
            ) : (
              <VolumeX className="h-4 w-4 text-[#A4928B]" />
            )}
            <span className="hidden sm:inline">
              {state.soundEnabled ? "Âm thanh: Bật" : "Âm thanh: Tắt"}
            </span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 px-4 pb-16 sm:px-6">
        <AnimatePresence mode="wait">
          {!state.unboxed ? (
            <GiftUnboxStage
              key="unbox-stage"
              soundEnabled={state.soundEnabled}
              onUnboxComplete={handleUnboxComplete}
            />
          ) : (
            <motion.div
              key="luck-package-stage"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.48, ease: "easeOut" }}
              className="pt-4 sm:pt-6"
            >
              <LuckPassCard
                recipientName={state.recipientName}
                onChangeName={handleChangeName}
                activated={state.activated}
                onActivate={handleActivate}
                validity={validity}
                luckTaps={state.luckTaps}
                soundEnabled={state.soundEnabled}
              />

              <LuckPerksGrid soundEnabled={state.soundEnabled} />

              <CalmCorner
                luckTaps={state.luckTaps}
                onPetMascot={handlePetMascot}
                soundEnabled={state.soundEnabled}
              />

              {/* Warm Birthday Footer */}
              <footer className="mx-auto mt-16 max-w-2xl text-center">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#F2E3D8] bg-white/75 px-4 py-2 text-xs font-bold text-[#7D6B66] shadow-xs">
                  <Gift className="h-4 w-4 text-[#FF8E72]" />
                  <span>
                    Chúc mừng sinh nhật! Chúc 365 ngày tới của em luôn dịu dàng,
                    nhẹ nhàng và ngập tràn may mắn 🍀
                  </span>
                </div>
              </footer>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
