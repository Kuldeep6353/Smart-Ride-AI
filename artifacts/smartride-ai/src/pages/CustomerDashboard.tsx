import { useEffect, useState } from "react";
import { speak } from "@/lib/voice";
import { NEARBY_DRIVERS, CHEAPEST_TIME, type Driver } from "@/lib/mockData";
import { isNightTime } from "@/lib/nightSafety";
import { LeafletMap } from "@/components/LeafletMap";

interface CustomerDashboardProps {
  onBack: () => void;
}

interface HintBubbleProps {
  icon: string;
  text: string;
  voice: string;
  className?: string;
}

function HintBubble({ icon, text, voice, className = "" }: HintBubbleProps) {
  const [flash, setFlash] = useState(false);
  return (
    <button
      onClick={() => {
        speak(voice);
        setFlash(true);
        setTimeout(() => setFlash(false), 600);
      }}
      className={`flex items-center gap-2 px-3 py-2 rounded-full text-xs font-semibold text-white shadow-xl transition-all duration-200 active:scale-95 ${
        flash ? "scale-105" : ""
      } ${className}`}
      style={{
        background: "rgba(10,15,30,0.75)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        border: "1px solid rgba(255,255,255,0.14)",
        boxShadow: "0 4px 20px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.08)",
      }}
    >
      <span className="text-sm">{icon}</span>
      <span className="text-white/90">{text}</span>
      <span className="text-blue-400 text-xs">🔊</span>
    </button>
  );
}

export default function CustomerDashboard({ onBack }: CustomerDashboardProps) {
  const [selectedDriver, setSelectedDriver] = useState<Driver | null>(null);
  const [booked, setBooked] = useState(false);
  const [nightMode] = useState(isNightTime());

  useEffect(() => {
    const timer = setTimeout(() => {
      speak(
        "Namaste! Yeh aapka map hai. Yahan aap nearby drivers dekh sakte hain. Kisi bhi driver ko tap karein aur ride book karein."
      );
    }, 700);
    return () => clearTimeout(timer);
  }, []);

  const handleDriverSelect = (driver: Driver) => {
    setSelectedDriver(driver);
    speak(
      `${driver.name} select kar liya. Yeh ${driver.eta} minute mein aayenge. Total kiraya ${driver.fare} rupaye hoga.`
    );
  };

  const handleBook = () => {
    if (!selectedDriver) return;
    setBooked(true);
    speak(
      `Ride book ho gayi! ${selectedDriver.name} ${selectedDriver.eta} minute mein pahunch jaayenge. Tayaar rahein!`
    );
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-gray-950">
      {/* ─── FULL SCREEN MAP ─── */}
      <div className="absolute inset-0 z-0">
        <LeafletMap
          mode="customer"
          drivers={NEARBY_DRIVERS}
          selectedDriverId={selectedDriver?.id ?? null}
          onDriverSelect={handleDriverSelect}
        />
      </div>

      {/* ─── MAP DARK OVERLAY (subtle) ─── */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, transparent 60%, rgba(2,6,23,0.45) 100%)",
        }}
      />

      {/* ─── NIGHT MODE BANNER ─── */}
      {nightMode && (
        <div
          className="absolute top-16 left-4 right-4 z-20 flex items-center gap-2 px-4 py-2.5 rounded-2xl text-amber-300 text-sm font-semibold"
          style={{
            background: "rgba(120,53,15,0.75)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            border: "1px solid rgba(251,191,36,0.25)",
          }}
        >
          🌙 Night Safety Mode — Surakshit raasta chunein
          <button onClick={() => speak("Raat ke samay surakshit raaste chunein. Night safety mode active hai.")} className="ml-auto text-amber-400">🔊</button>
        </div>
      )}

      {/* ─── TOP BAR ─── */}
      <div className="absolute top-4 left-4 right-4 z-20 flex items-center gap-3">
        <button
          onClick={onBack}
          className="flex items-center justify-center w-10 h-10 rounded-2xl text-white shadow-xl transition-all active:scale-90"
          style={{
            background: "rgba(10,15,30,0.75)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.12)",
          }}
        >
          ←
        </button>

        <div
          className="flex items-center gap-3 px-4 py-2.5 rounded-2xl flex-1 shadow-xl"
          style={{
            background: "rgba(10,15,30,0.75)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.12)",
          }}
        >
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          <p className="text-white text-sm font-semibold">Aas-Paas Drivers</p>
          <span className="text-gray-400 text-xs ml-auto">{NEARBY_DRIVERS.length} available</span>
        </div>

        {/* Profile bubble */}
        <div
          className="flex items-center justify-center w-10 h-10 rounded-2xl shadow-xl"
          style={{
            background: "rgba(37,99,235,0.6)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            border: "1px solid rgba(96,165,250,0.3)",
          }}
        >
          <span className="text-lg">👤</span>
        </div>
      </div>

      {/* ─── FLOATING HINT BUBBLES ─── */}
      <div className="absolute top-24 left-4 z-20 flex flex-col gap-2">
        <HintBubble
          icon="🗺️"
          text="Yaha drivers dikhte hain"
          voice="Yeh map hai. Yahan aapke aas paas ke saare drivers dikhte hain. Green circle ek driver hai."
        />
        <HintBubble
          icon="☝️"
          text="Driver tap karke select karein"
          voice="Kisi bhi driver ko tap karein. Unki details neeche dikhengi."
        />
      </div>

      {/* ─── RIGHT SIDE DRIVER LIST ─── */}
      <div className="absolute top-20 right-4 bottom-52 z-20 w-64 hidden md:flex flex-col">
        <div
          className="flex-1 rounded-[22px] overflow-hidden flex flex-col shadow-2xl"
          style={{
            background: "rgba(5,8,22,0.78)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            border: "1px solid rgba(255,255,255,0.09)",
          }}
        >
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/8">
            <p className="text-white text-sm font-semibold">Drivers</p>
            <button
              onClick={() => speak("Yahan se koi bhi driver chunein. Har driver ka time aur kiraya likha hai.")}
              className="text-blue-400 text-xs"
            >
              🔊 Kya karein?
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-3 py-2 flex flex-col gap-2">
            {NEARBY_DRIVERS.map((driver) => {
              const isSelected = selectedDriver?.id === driver.id;
              return (
                <button
                  key={driver.id}
                  onClick={() => handleDriverSelect(driver)}
                  className={`w-full text-left rounded-xl px-3 py-2.5 transition-all duration-200 border ${
                    isSelected
                      ? "border-amber-500/50 scale-[1.02]"
                      : "border-white/8 hover:border-white/20"
                  }`}
                  style={{
                    background: isSelected
                      ? "rgba(245,158,11,0.15)"
                      : "rgba(255,255,255,0.04)",
                  }}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white font-semibold text-sm">{driver.name}</p>
                      <p className="text-gray-400 text-xs">{driver.vehicle}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-green-400 font-bold text-sm">₹{driver.fare}</p>
                      <p className="text-gray-500 text-xs">⏱ {driver.eta}m</p>
                    </div>
                  </div>
                  <div className="flex gap-3 mt-1.5 text-xs text-gray-500">
                    <span>📍 {driver.distance}km</span>
                    <span>⭐ {driver.rating}</span>
                    {isSelected && <span className="ml-auto text-amber-400 font-semibold">✓ Selected</span>}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ─── BOTTOM PANEL ─── */}
      <div className="absolute bottom-4 left-4 right-4 md:right-72 z-20 flex flex-col gap-3">
        {/* Cheapest time row */}
        <div
          className="flex items-center gap-3 px-4 py-3 rounded-[18px] shadow-xl"
          style={{
            background: "rgba(5,8,22,0.78)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            border: "1px solid rgba(99,102,241,0.2)",
          }}
        >
          <div className="flex items-center gap-2 flex-1">
            <span className="text-xl">⏰</span>
            <div>
              <p className="text-indigo-300 text-xs font-medium">Sabse Sasta Samay</p>
              <p className="text-white font-bold text-sm">{CHEAPEST_TIME.time} — ₹{CHEAPEST_TIME.fare} only</p>
            </div>
          </div>
          <button
            onClick={() =>
              speak(
                `Sabse sasta samay ${CHEAPEST_TIME.time} hai. Tab kiraya sirf ${CHEAPEST_TIME.fare} rupaye hoga. ${CHEAPEST_TIME.reason}.`
              )
            }
            className="text-indigo-400 text-base"
          >
            🔊
          </button>
          <HintBubble
            icon="🧠"
            text="Best time"
            voice="Yeh aapka sabse sasta samay hai. Is waqt ride lene par aapko bahut bachat hogi."
          />
        </div>

        {/* Selected driver + booking or driver list (mobile) */}
        {selectedDriver ? (
          <div
            className="rounded-[22px] p-4 shadow-2xl"
            style={{
              background: "rgba(5,8,22,0.82)",
              backdropFilter: "blur(28px)",
              WebkitBackdropFilter: "blur(28px)",
              border: "1px solid rgba(245,158,11,0.25)",
              boxShadow: "0 8px 40px rgba(0,0,0,0.6), 0 0 0 1px rgba(245,158,11,0.1)",
            }}
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="text-amber-300 text-xs font-medium mb-0.5">Selected Driver</p>
                <p className="text-white font-bold text-base">{selectedDriver.name}</p>
                <p className="text-gray-400 text-xs">{selectedDriver.vehicle} · ⭐ {selectedDriver.rating}</p>
              </div>
              <button
                onClick={() =>
                  speak(
                    `${selectedDriver.name} select hain. ${selectedDriver.eta} minute mein aayenge. Kiraya ${selectedDriver.fare} rupaye.`
                  )
                }
                className="text-blue-400 text-base mt-0.5"
              >
                🔊
              </button>
            </div>
            <div className="grid grid-cols-3 gap-2 mb-4">
              {[
                { label: "Kiraya", value: `₹${selectedDriver.fare}`, color: "text-amber-300" },
                { label: "ETA", value: `${selectedDriver.eta} min`, color: "text-blue-300" },
                { label: "Doori", value: `${selectedDriver.distance} km`, color: "text-green-300" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="text-center rounded-xl py-2.5"
                  style={{ background: "rgba(255,255,255,0.06)" }}
                >
                  <p className={`font-bold text-sm ${item.color}`}>{item.value}</p>
                  <p className="text-gray-500 text-xs mt-0.5">{item.label}</p>
                </div>
              ))}
            </div>

            {!booked ? (
              <button
                onClick={handleBook}
                className="w-full bg-blue-600 hover:bg-blue-500 active:scale-[0.98] text-white font-bold py-3.5 rounded-xl transition-all text-base shadow-lg shadow-blue-500/30"
              >
                🚀 Ride Book Karein
              </button>
            ) : (
              <div
                className="w-full py-3.5 rounded-xl text-center"
                style={{
                  background: "rgba(21,128,61,0.25)",
                  border: "1px solid rgba(34,197,94,0.3)",
                }}
              >
                <p className="text-green-400 font-bold">✅ Ride Book Ho Gayi!</p>
                <p className="text-green-300 text-sm mt-0.5">Driver aa raha hai...</p>
              </div>
            )}
          </div>
        ) : (
          /* Mobile driver list when none selected */
          <div
            className="md:hidden rounded-[22px] p-3 shadow-xl"
            style={{
              background: "rgba(5,8,22,0.78)",
              backdropFilter: "blur(24px)",
              WebkitBackdropFilter: "blur(24px)",
              border: "1px solid rgba(255,255,255,0.09)",
            }}
          >
            <p className="text-gray-400 text-xs font-medium px-1 mb-2">Koi driver chunein 👇</p>
            <div className="flex gap-2 overflow-x-auto pb-1">
              {NEARBY_DRIVERS.map((driver) => (
                <button
                  key={driver.id}
                  onClick={() => handleDriverSelect(driver)}
                  className="flex-shrink-0 rounded-xl px-3 py-2.5 text-left transition-all active:scale-95"
                  style={{
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    minWidth: "140px",
                  }}
                >
                  <p className="text-white font-semibold text-sm">{driver.name}</p>
                  <p className="text-gray-400 text-xs">{driver.vehicle}</p>
                  <div className="flex items-center justify-between mt-1.5">
                    <span className="text-green-400 font-bold text-sm">₹{driver.fare}</span>
                    <span className="text-gray-500 text-xs">⏱ {driver.eta}m</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
