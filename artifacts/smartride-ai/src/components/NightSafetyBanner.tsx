import { useEffect } from "react";
import { speak } from "@/lib/voice";

export function NightSafetyBanner() {
  useEffect(() => {
    speak("Kripya surakshit raaston ka chunav karein");
  }, []);

  return (
    <div className="flex items-center gap-3 bg-amber-500/10 border border-amber-500/30 rounded-xl px-4 py-3 mb-4">
      <span className="text-2xl">🌙</span>
      <div className="flex-1">
        <p className="text-amber-300 font-semibold text-sm">Night Safety Mode Active</p>
        <p className="text-amber-200 text-xs opacity-80">Kripya surakshit raaston ka chunav karein</p>
      </div>
      <button
        onClick={() => speak("Kripya surakshit raaston ka chunav karein")}
        className="text-amber-400 hover:text-amber-200 transition-colors text-lg"
      >
        🔊
      </button>
    </div>
  );
}
