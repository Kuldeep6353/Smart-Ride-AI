import { useEffect, useState } from "react";
import {
  speak,
  speakWithProfile,
  setSelectedProfile,
  getSelectedProfile,
  VOICE_PROFILES,
  type VoiceProfile,
} from "@/lib/voice";
import { isNightTime } from "@/lib/nightSafety";

const SAMPLE_TEXT = "Namaste! Main aapka SmartRide assistant hoon. Aapki madad karna mera kaam hai.";

interface OnboardingProps {
  onRoleSelect: (role: "customer" | "driver") => void;
}

export default function Onboarding({ onRoleSelect }: OnboardingProps) {
  const [nightMode] = useState(isNightTime());
  const [hovered, setHovered] = useState<string | null>(null);
  const [selectedProfileId, setSelectedProfileId] = useState(
    () => getSelectedProfile().id
  );
  const [playing, setPlaying] = useState<string | null>(null);
  const [showVoicePicker, setShowVoicePicker] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      speak("Namaste! Aap apna role chunein – customer ya driver");
    }, 700);
    return () => clearTimeout(timer);
  }, []);

  const handleProfileSelect = (profile: VoiceProfile) => {
    setSelectedProfile(profile.id);
    setSelectedProfileId(profile.id);
  };

  const handlePreview = (profile: VoiceProfile) => {
    setPlaying(profile.id);
    speakWithProfile(SAMPLE_TEXT, profile);
    setTimeout(() => setPlaying(null), 3500);
  };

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

        <div className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 mb-6 text-center backdrop-blur-sm">
          <p className="text-white text-xl font-semibold leading-snug">
            Namaste! SmartRide AI mein aapka swagat hai
          </p>
          <p className="text-gray-400 text-sm mt-2">Welcome to SmartRide AI</p>
        </div>

        <button
          onClick={() => setShowVoicePicker((v) => !v)}
          className="w-full flex items-center justify-between bg-white/5 border border-white/10 rounded-xl px-4 py-3 mb-4 hover:bg-white/10 transition-colors"
        >
          <div className="flex items-center gap-2">
            <span className="text-lg">🎙️</span>
            <div className="text-left">
              <p className="text-sm font-semibold text-white">
                Assistant Voice:{" "}
                <span className="text-blue-300">
                  {VOICE_PROFILES.find((p) => p.id === selectedProfileId)?.name ?? "Ravi"}
                </span>
              </p>
              <p className="text-xs text-gray-500">
                {VOICE_PROFILES.find((p) => p.id === selectedProfileId)?.description}
              </p>
            </div>
          </div>
          <span className="text-gray-400 text-sm transition-transform duration-200" style={{ transform: showVoicePicker ? "rotate(180deg)" : "rotate(0deg)" }}>
            ▼
          </span>
        </button>

        {showVoicePicker && (
          <div className="w-full mb-4 bg-gray-900/80 border border-white/10 rounded-2xl overflow-hidden">
            <p className="text-xs text-gray-400 px-4 pt-3 pb-2 font-medium tracking-wide uppercase">
              4 voices available — tap ▶ to preview
            </p>
            <div className="flex flex-col divide-y divide-white/5">
              {VOICE_PROFILES.map((profile) => {
                const isSelected = selectedProfileId === profile.id;
                const isPlaying = playing === profile.id;
                return (
                  <div
                    key={profile.id}
                    className={`flex items-center gap-3 px-4 py-3 transition-colors ${
                      isSelected ? "bg-blue-600/15" : "hover:bg-white/5"
                    }`}
                  >
                    <button
                      onClick={() => handleProfileSelect(profile)}
                      className="flex items-center gap-3 flex-1 text-left"
                    >
                      <div
                        className={`flex items-center justify-center w-10 h-10 rounded-xl text-xl flex-shrink-0 ${
                          isSelected
                            ? "bg-blue-600/30 border border-blue-500/40"
                            : "bg-white/5 border border-white/10"
                        }`}
                      >
                        {profile.emoji}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="font-semibold text-sm text-white">
                            {profile.name}
                          </p>
                          <span className="text-gray-500 text-xs">{profile.hindiName}</span>
                          {isSelected && (
                            <span className="ml-auto text-xs bg-blue-500/20 text-blue-300 border border-blue-500/30 rounded-full px-2 py-0.5">
                              ✓ Selected
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-gray-400 truncate mt-0.5">
                          {profile.description}
                        </p>
                        <div className="flex gap-3 mt-1 text-xs text-gray-600">
                          <span>
                            Pitch:{" "}
                            {profile.pitch < 0.7
                              ? "Bahut gehri"
                              : profile.pitch < 1.0
                              ? "Gehri"
                              : profile.pitch < 1.15
                              ? "Normal"
                              : "Oonchi"}
                          </span>
                          <span>
                            Speed:{" "}
                            {profile.rate < 0.85
                              ? "Dheemi"
                              : profile.rate < 0.95
                              ? "Normal"
                              : "Tez"}
                          </span>
                        </div>
                      </div>
                    </button>
                    <button
                      onClick={() => handlePreview(profile)}
                      disabled={isPlaying}
                      className={`flex items-center gap-1.5 flex-shrink-0 text-xs px-3 py-1.5 rounded-lg border transition-all ${
                        isPlaying
                          ? "bg-blue-600/30 border-blue-500/40 text-blue-300 animate-pulse"
                          : "bg-white/5 border-white/10 text-gray-300 hover:bg-white/10"
                      }`}
                    >
                      {isPlaying ? (
                        <>
                          <span className="text-base">🔊</span>
                          <span>Playing...</span>
                        </>
                      ) : (
                        <>
                          <span className="text-base">▶</span>
                          <span>Preview</span>
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
            <p className="text-xs text-gray-600 px-4 py-2 text-center">
              Ek voice chunein, phir role select karein
            </p>
          </div>
        )}

        <p className="text-gray-400 text-sm mb-4 text-center">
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
          className="mt-7 flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm"
        >
          <span className="text-lg">🔊</span>
          <span>Dobaara sunein</span>
        </button>
      </div>
    </div>
  );
}
