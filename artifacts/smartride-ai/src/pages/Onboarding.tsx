import React from "react";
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

const SAMPLE_TEXT =
  "Namaste! Main aapka SmartRide assistant hoon. Aapki madad karna mera kaam hai.";

const glass = {
  background: "rgba(5,8,22,0.72)",
  backdropFilter: "blur(24px)",
  WebkitBackdropFilter: "blur(24px)",
  border: "1px solid rgba(255,255,255,0.1)",
  boxShadow:
    "0 8px 32px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.06)",
} as React.CSSProperties;

interface OnboardingProps {
  onRoleSelect: (role: "customer" | "driver") => void;
}

export default function Onboarding({ onRoleSelect }: OnboardingProps) {
  const [nightMode] = useState(isNightTime());
  const [selectedProfileId, setSelectedProfileId] = useState(
    () => getSelectedProfile().id
  );
  const [playing, setPlaying] = useState<string | null>(null);
  const [showVoicePicker, setShowVoicePicker] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      speak("Namaste! Aapka swagat hai SmartRide AI mein. Aap apna role chunein.");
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
      className={`min-h-screen flex flex-col items-center justify-center px-4 py-10 relative overflow-hidden ${
        nightMode
          ? "bg-gradient-to-br from-gray-950 via-indigo-950 to-gray-900"
          : "bg-gradient-to-br from-gray-950 via-blue-950 to-gray-900"
      }`}
    >
      {/* Background ambient blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-700/8 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -right-32 w-80 h-80 bg-violet-700/8 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 left-1/3 w-72 h-72 bg-indigo-700/8 rounded-full blur-3xl" />
      </div>

      {nightMode && (
        <div
          className="absolute top-4 left-4 right-4 z-10 flex items-center gap-2 px-4 py-3 rounded-2xl"
          style={{
            background: "rgba(120,53,15,0.7)",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
            border: "1px solid rgba(251,191,36,0.2)",
          }}
        >
          <span className="text-amber-400 text-lg">🌙</span>
          <p className="text-amber-300 text-sm font-semibold">
            Night Safety Mode — Surakshit raaste chunein
          </p>
        </div>
      )}

      <div className="relative z-10 flex flex-col items-center max-w-sm w-full">
        {/* Logo */}
        <div
          className="flex items-center justify-center w-20 h-20 rounded-[22px] mb-6 shadow-2xl"
          style={{
            background: "linear-gradient(135deg, #3b82f6 0%, #7c3aed 100%)",
            boxShadow: "0 20px 40px rgba(59,130,246,0.35)",
          }}
        >
          <span className="text-4xl">🚗</span>
        </div>

        <h1 className="text-3xl font-bold text-white text-center mb-1 tracking-tight">
          SmartRide AI
        </h1>
        <p className="text-blue-300/80 text-sm text-center mb-6 font-medium">
          Voice-Guided Ride System for Real India
        </p>

        {/* Welcome card */}
        <div
          className="w-full rounded-[22px] px-6 py-5 mb-5 text-center"
          style={glass}
        >
          <p className="text-white text-xl font-semibold leading-snug">
            Namaste! SmartRide AI mein aapka swagat hai
          </p>
          <p className="text-gray-400/80 text-sm mt-2">Welcome to SmartRide AI</p>
          <button
            onClick={() =>
              speak(
                "Namaste! Aapka swagat hai SmartRide AI mein. Aap apna role chunein."
              )
            }
            className="mt-3 flex items-center gap-1.5 text-blue-400 hover:text-blue-300 transition-colors text-xs mx-auto"
          >
            <span className="text-base">🔊</span>
            <span>Dobaara sunein</span>
          </button>
        </div>

        {/* Voice picker toggle */}
        <button
          onClick={() => setShowVoicePicker((v) => !v)}
          className="w-full flex items-center justify-between px-4 py-3 rounded-2xl mb-4 transition-all hover:opacity-90"
          style={glass}
        >
          <div className="flex items-center gap-2">
            <span className="text-lg">🎙️</span>
            <div className="text-left">
              <p className="text-sm font-semibold text-white">
                Voice:{" "}
                <span className="text-blue-300">
                  {VOICE_PROFILES.find((p) => p.id === selectedProfileId)?.name}
                </span>
              </p>
              <p className="text-xs text-gray-500 mt-0.5">
                {VOICE_PROFILES.find((p) => p.id === selectedProfileId)?.description}
              </p>
            </div>
          </div>
          <span
            className="text-gray-400 text-xs transition-transform duration-300"
            style={{ transform: showVoicePicker ? "rotate(180deg)" : "rotate(0deg)", display: "inline-block" }}
          >
            ▼
          </span>
        </button>

        {/* Voice picker panel */}
        {showVoicePicker && (
          <div
            className="w-full rounded-[22px] overflow-hidden mb-4"
            style={glass}
          >
            <p className="text-xs text-gray-500 px-4 pt-3 pb-2 font-medium uppercase tracking-wide">
              4 Voices — tap ▶ to preview
            </p>
            <div className="flex flex-col divide-y divide-white/5">
              {VOICE_PROFILES.map((profile) => {
                const isSelected = selectedProfileId === profile.id;
                const isPlaying = playing === profile.id;
                return (
                  <div
                    key={profile.id}
                    className={`flex items-center gap-3 px-4 py-3 transition-colors ${
                      isSelected ? "bg-blue-600/12" : "hover:bg-white/4"
                    }`}
                  >
                    <button
                      onClick={() => handleProfileSelect(profile)}
                      className="flex items-center gap-3 flex-1 text-left"
                    >
                      <div
                        className="flex items-center justify-center w-10 h-10 rounded-xl text-xl flex-shrink-0"
                        style={{
                          background: isSelected
                            ? "rgba(59,130,246,0.25)"
                            : "rgba(255,255,255,0.05)",
                          border: isSelected
                            ? "1px solid rgba(96,165,250,0.4)"
                            : "1px solid rgba(255,255,255,0.08)",
                        }}
                      >
                        {profile.emoji}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <p className="font-semibold text-sm text-white">{profile.name}</p>
                          <span className="text-gray-500 text-xs">{profile.hindiName}</span>
                          {isSelected && (
                            <span
                              className="text-xs px-2 py-0.5 rounded-full"
                              style={{
                                background: "rgba(59,130,246,0.2)",
                                color: "#93c5fd",
                                border: "1px solid rgba(59,130,246,0.3)",
                              }}
                            >
                              ✓ Selected
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-gray-400 mt-0.5">{profile.description}</p>
                      </div>
                    </button>
                    <button
                      onClick={() => handlePreview(profile)}
                      disabled={isPlaying}
                      className={`flex items-center gap-1 flex-shrink-0 text-xs px-2.5 py-1.5 rounded-lg border transition-all ${
                        isPlaying
                          ? "animate-pulse"
                          : "hover:opacity-80"
                      }`}
                      style={{
                        background: isPlaying
                          ? "rgba(59,130,246,0.25)"
                          : "rgba(255,255,255,0.06)",
                        border: isPlaying
                          ? "1px solid rgba(96,165,250,0.4)"
                          : "1px solid rgba(255,255,255,0.1)",
                        color: isPlaying ? "#93c5fd" : "#d1d5db",
                      }}
                    >
                      <span>{isPlaying ? "🔊" : "▶"}</span>
                      <span>{isPlaying ? "..." : "Play"}</span>
                    </button>
                  </div>
                );
              })}
            </div>
            <p className="text-xs text-gray-600 px-4 py-2.5 text-center">
              Voice chunein, phir role select karein
            </p>
          </div>
        )}

        <p className="text-gray-400/80 text-sm mb-4 text-center">
          Aap apna role chunein / Choose your role
        </p>

        {/* Role buttons */}
        <div className="flex flex-col gap-4 w-full">
          <button
            onMouseEnter={() => setHovered("customer")}
            onMouseLeave={() => setHovered(null)}
            onClick={() => {
              speak("Customer dashboard khul raha hai. Apni ride book karein.");
              setTimeout(() => onRoleSelect("customer"), 350);
            }}
            className="group flex items-center gap-4 w-full rounded-[22px] px-6 py-5 transition-all duration-200 active:scale-[0.98]"
            style={{
              background:
                hovered === "customer"
                  ? "rgba(37,99,235,0.6)"
                  : "rgba(37,99,235,0.2)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              border:
                hovered === "customer"
                  ? "1px solid rgba(96,165,250,0.5)"
                  : "1px solid rgba(96,165,250,0.2)",
              boxShadow:
                hovered === "customer"
                  ? "0 8px 32px rgba(37,99,235,0.4)"
                  : "0 4px 16px rgba(0,0,0,0.3)",
              transform: hovered === "customer" ? "scale(1.02)" : "scale(1)",
            }}
          >
            <div
              className="flex items-center justify-center w-12 h-12 rounded-2xl text-2xl flex-shrink-0"
              style={{ background: "rgba(255,255,255,0.12)" }}
            >
              👤
            </div>
            <div className="text-left">
              <p className="text-white font-bold text-lg">Main Customer hoon</p>
              <p className="text-blue-300/80 text-sm">Ride book karein</p>
            </div>
            <span className="ml-auto text-white/50 group-hover:text-white transition-colors text-xl">→</span>
          </button>

          <button
            onMouseEnter={() => setHovered("driver")}
            onMouseLeave={() => setHovered(null)}
            onClick={() => {
              speak("Driver dashboard khul raha hai. Ride accept karein aur kamaein.");
              setTimeout(() => onRoleSelect("driver"), 350);
            }}
            className="group flex items-center gap-4 w-full rounded-[22px] px-6 py-5 transition-all duration-200 active:scale-[0.98]"
            style={{
              background:
                hovered === "driver"
                  ? "rgba(21,128,61,0.6)"
                  : "rgba(21,128,61,0.2)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              border:
                hovered === "driver"
                  ? "1px solid rgba(74,222,128,0.5)"
                  : "1px solid rgba(74,222,128,0.2)",
              boxShadow:
                hovered === "driver"
                  ? "0 8px 32px rgba(21,128,61,0.4)"
                  : "0 4px 16px rgba(0,0,0,0.3)",
              transform: hovered === "driver" ? "scale(1.02)" : "scale(1)",
            }}
          >
            <div
              className="flex items-center justify-center w-12 h-12 rounded-2xl text-2xl flex-shrink-0"
              style={{ background: "rgba(255,255,255,0.12)" }}
            >
              🚗
            </div>
            <div className="text-left">
              <p className="text-white font-bold text-lg">Main Driver hoon</p>
              <p className="text-green-300/80 text-sm">Ride accept karein aur kamaein</p>
            </div>
            <span className="ml-auto text-white/50 group-hover:text-white transition-colors text-xl">→</span>
          </button>
        </div>
      </div>
    </div>
  );
}

