import { useEffect, useState } from "react";
import { speak } from "@/lib/voice";
import { isNightTime } from "@/lib/nightSafety";

interface OnboardingProps {
  onRoleSelect: (role: "customer" | "driver") => void;
}

export default function Onboarding({ onRoleSelect }: OnboardingProps) {
  const [nightMode] = useState(isNightTime());
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      speak("Namaste! Aap apna role chunein – customer ya driver");
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={`min-h-screen flex flex-col items-center justify-center px-4 py-8 relative overflow-hidden ${
        nightMode
          ? "bg-gradient-to-br from-gray-950 via-indigo-950 to-gray-900"
          : "bg-gradient-to-br from-gray-950 via-blue-950 to-gray-900"
      }`}
    >
      {nightMode && (
        <div className="absolute top-4 left-4 right-4 flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 rounded-xl px-4 py-3 z-10">
          <span className="text-amber-400 text-lg">🌙</span>
          <div>
            <p className="text-amber-300 font-semibold text-sm">Night Safety Mode Active</p>
            <p className="text-amber-200 text-xs opacity-80">Kripya surakshit raaston ka chunav karein</p>
          </div>
        </div>
      )}

      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-violet-600/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 flex flex-col items-center max-w-sm w-full">
        <div className="flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-violet-600 mb-6 shadow-2xl">
          <span className="text-4xl">🚗</span>
        </div>

        <h1 className="text-3xl font-bold text-white text-center mb-2 tracking-tight">
          SmartRide AI
        </h1>
        <p className="text-blue-300 text-sm text-center mb-2 font-medium">
          Voice-Guided Ride System for Real India
        </p>

        <div className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 mb-8 text-center backdrop-blur-sm">
          <p className="text-white text-xl font-semibold leading-snug">
            Namaste! SmartRide AI mein aapka swagat hai
          </p>
          <p className="text-gray-400 text-sm mt-2">
            Welcome to SmartRide AI
          </p>
        </div>

        <p className="text-gray-400 text-sm mb-5 text-center">
          Aap apna role chunein / Choose your role
        </p>

        <div className="flex flex-col gap-4 w-full">
          <button
            onMouseEnter={() => setHovered("customer")}
            onMouseLeave={() => setHovered(null)}
            onClick={() => {
              speak("Customer dashboard khul raha hai");
              setTimeout(() => onRoleSelect("customer"), 400);
            }}
            className={`group flex items-center gap-4 w-full rounded-2xl px-6 py-5 transition-all duration-200 border ${
              hovered === "customer"
                ? "bg-blue-600 border-blue-500 scale-[1.02] shadow-xl shadow-blue-500/25"
                : "bg-blue-600/20 border-blue-500/30 hover:bg-blue-600/30"
            }`}
          >
            <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-white/10 flex-shrink-0 text-2xl">
              👤
            </div>
            <div className="text-left">
              <p className="text-white font-bold text-lg">Main Customer hoon</p>
              <p className="text-blue-300 text-sm">Ride book karein</p>
            </div>
            <span className="ml-auto text-white/50 group-hover:text-white transition-colors text-xl">→</span>
          </button>

          <button
            onMouseEnter={() => setHovered("driver")}
            onMouseLeave={() => setHovered(null)}
            onClick={() => {
              speak("Driver dashboard khul raha hai");
              setTimeout(() => onRoleSelect("driver"), 400);
            }}
            className={`group flex items-center gap-4 w-full rounded-2xl px-6 py-5 transition-all duration-200 border ${
              hovered === "driver"
                ? "bg-green-600 border-green-500 scale-[1.02] shadow-xl shadow-green-500/25"
                : "bg-green-600/20 border-green-500/30 hover:bg-green-600/30"
            }`}
          >
            <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-white/10 flex-shrink-0 text-2xl">
              🚗
            </div>
            <div className="text-left">
              <p className="text-white font-bold text-lg">Main Driver hoon</p>
              <p className="text-green-300 text-sm">Ride accept karein aur kamaein</p>
            </div>
            <span className="ml-auto text-white/50 group-hover:text-white transition-colors text-xl">→</span>
          </button>
        </div>

        <button
          onClick={() => speak("Namaste! Aap apna role chunein – customer ya driver")}
          className="mt-8 flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm"
        >
          <span className="text-lg">🔊</span>
          <span>Dobaara sunein</span>
        </button>
      </div>
    </div>
  );
}
