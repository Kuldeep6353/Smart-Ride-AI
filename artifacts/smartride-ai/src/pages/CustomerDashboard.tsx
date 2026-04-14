import { useEffect, useState } from "react";
import { speak } from "@/lib/voice";
import { NEARBY_DRIVERS, CHEAPEST_TIME, type Driver } from "@/lib/mockData";
import { isNightTime } from "@/lib/nightSafety";
import { NightSafetyBanner } from "@/components/NightSafetyBanner";
import { VoiceButton } from "@/components/VoiceButton";
import { LeafletMap } from "@/components/LeafletMap";

interface CustomerDashboardProps {
  onBack: () => void;
}

export default function CustomerDashboard({ onBack }: CustomerDashboardProps) {
  const [selectedDriver, setSelectedDriver] = useState<Driver | null>(null);
  const [booked, setBooked] = useState(false);
  const [nightMode] = useState(isNightTime());

  useEffect(() => {
    const timer = setTimeout(() => {
      speak(
        "Map par aapke aas paas drivers dikh rahe hain. Aap kisi bhi driver ko select kar sakte hain."
      );
    }, 700);
    return () => clearTimeout(timer);
  }, []);

  const handleDriverSelect = (driver: Driver) => {
    setSelectedDriver(driver);
    speak(
      `${driver.name} select kiya gaya hai. ${driver.eta} minute mein aayenge. Kiraya ${driver.fare} rupaye hoga.`
    );
  };

  const handleBook = () => {
    if (!selectedDriver) return;
    setBooked(true);
    speak(
      `Aapki ride book ho gayi hai. ${selectedDriver.name} ${selectedDriver.eta} minute mein aayenge.`
    );
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col">
      <header className="flex items-center gap-3 px-4 py-4 border-b border-white/10 bg-gray-900/80 backdrop-blur-sm">
        <button
          onClick={onBack}
          className="flex items-center justify-center w-9 h-9 rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-sm"
        >
          ←
        </button>
        <div className="flex items-center gap-2">
          <span className="text-xl">👤</span>
          <div>
            <p className="font-bold text-sm">Customer Dashboard</p>
            <p className="text-gray-400 text-xs">Apni ride book karein</p>
          </div>
        </div>
        <button
          onClick={() =>
            speak(
              "Map par aapke aas paas drivers dikh rahe hain. Aap kisi bhi driver ko select kar sakte hain."
            )
          }
          className="ml-auto flex items-center gap-1.5 bg-blue-600/20 border border-blue-500/30 rounded-xl px-3 py-2 text-blue-300 hover:bg-blue-600/30 transition-colors text-xs"
        >
          <span>🔊</span>
          <span>Sunein</span>
        </button>
      </header>

      <div className="flex flex-col lg:flex-row flex-1 gap-0 lg:gap-4 p-4">
        <div className="flex flex-col flex-1 gap-4">
          {nightMode && <NightSafetyBanner />}

          <div className="bg-gray-900 border border-white/10 rounded-2xl overflow-hidden" style={{ height: "320px" }}>
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
              <div className="flex items-center gap-2">
                <span className="text-base">🗺️</span>
                <p className="text-sm font-semibold">Aas-Paas Drivers</p>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span className="text-xs text-gray-400">{NEARBY_DRIVERS.length} Available</span>
              </div>
            </div>
            <div style={{ height: "calc(100% - 48px)" }}>
              <LeafletMap
                drivers={NEARBY_DRIVERS}
                selectedDriverId={selectedDriver?.id ?? null}
                onDriverSelect={handleDriverSelect}
              />
            </div>
          </div>

          <div className="bg-blue-950/30 border border-blue-500/20 rounded-2xl px-4 py-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="text-base">⏰</span>
                <p className="text-sm font-semibold text-blue-200">Sabse Sasta Samay</p>
              </div>
              <VoiceButton
                text={`Sabse sasta samay ${CHEAPEST_TIME.time} hai. Tab kiraya sirf ${CHEAPEST_TIME.fare} rupaye hoga.`}
                label="Sunein"
              />
            </div>
            <div className="flex items-center gap-4">
              <div className="flex-1 bg-blue-900/30 rounded-xl px-4 py-3 text-center border border-blue-500/20">
                <p className="text-2xl font-bold text-blue-300">{CHEAPEST_TIME.time}</p>
                <p className="text-xs text-gray-400 mt-0.5">Best Time</p>
              </div>
              <div className="flex-1 bg-green-900/30 rounded-xl px-4 py-3 text-center border border-green-500/20">
                <p className="text-2xl font-bold text-green-300">₹{CHEAPEST_TIME.fare}</p>
                <p className="text-xs text-gray-400 mt-0.5">Sasta Kiraya</p>
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-2 text-center">{CHEAPEST_TIME.reason}</p>
          </div>
        </div>

        <div className="lg:w-80 flex flex-col gap-4">
          <div className="bg-gray-900 border border-white/10 rounded-2xl px-4 py-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span>🚗</span>
                <p className="text-sm font-semibold">Drivers Chunein</p>
              </div>
              <VoiceButton
                text="Yahan neeche diye gaye drivers mein se koi ek chunein. Har driver ka ETA, doori aur kiraya likha hai."
                label="Kya karein?"
              />
            </div>
            <div className="flex flex-col gap-2 max-h-56 overflow-y-auto pr-1">
              {NEARBY_DRIVERS.map((driver) => (
                <button
                  key={driver.id}
                  onClick={() => handleDriverSelect(driver)}
                  className={`w-full text-left rounded-xl px-4 py-3 transition-all border ${
                    selectedDriver?.id === driver.id
                      ? "bg-amber-500/15 border-amber-500/40 shadow-md"
                      : "bg-white/5 border-white/10 hover:bg-white/10"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-sm">{driver.name}</p>
                      <p className="text-xs text-gray-400">{driver.vehicle}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-green-400 font-bold text-sm">₹{driver.fare}</p>
                      <p className="text-xs text-gray-500">⏱ {driver.eta} min</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 mt-2 text-xs text-gray-400">
                    <span>📍 {driver.distance} km</span>
                    <span>⭐ {driver.rating}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {selectedDriver && (
            <div className="bg-gray-900 border border-white/10 rounded-2xl px-4 py-4">
              <div className="flex items-center gap-2 mb-3">
                <span>✅</span>
                <p className="text-sm font-semibold">Selected Driver</p>
              </div>
              <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl px-4 py-3 mb-3">
                <p className="font-bold">{selectedDriver.name}</p>
                <p className="text-gray-400 text-xs">{selectedDriver.vehicle}</p>
                <div className="grid grid-cols-3 gap-2 mt-3">
                  <div className="text-center">
                    <p className="text-amber-300 font-bold text-base">₹{selectedDriver.fare}</p>
                    <p className="text-xs text-gray-500">Kiraya</p>
                  </div>
                  <div className="text-center">
                    <p className="text-blue-300 font-bold text-base">{selectedDriver.eta}m</p>
                    <p className="text-xs text-gray-500">ETA</p>
                  </div>
                  <div className="text-center">
                    <p className="text-green-300 font-bold text-base">{selectedDriver.distance}km</p>
                    <p className="text-xs text-gray-500">Doori</p>
                  </div>
                </div>
              </div>

              {!booked ? (
                <button
                  onClick={handleBook}
                  className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-xl transition-all text-base active:scale-95"
                >
                  Ride Book Karein 🚀
                </button>
              ) : (
                <div className="w-full bg-green-600/20 border border-green-500/30 rounded-xl py-3 text-center">
                  <p className="text-green-400 font-bold">✅ Ride Book Ho Gayi!</p>
                  <p className="text-green-300 text-sm">Driver aa raha hai...</p>
                </div>
              )}
            </div>
          )}

          <div className="grid grid-cols-1 gap-3">
            <GuidePanel
              icon="🗺️"
              title="Map pe Drivers"
              desc="Yaha drivers dikhte hain"
              voice="Yahan map pe aapke aas paas ke sabhi available drivers dikhaaye jaate hain. Green dot ek driver hai."
            />
            <GuidePanel
              icon="☝️"
              title="Ride Book Karein"
              desc="Yaha click karke ride book karein"
              voice="Pehle koi driver chunein, phir Ride Book Karein button dabaayein. Aapki ride confirm ho jaayegi."
            />
            <GuidePanel
              icon="⏰"
              title="Best Time Check Karein"
              desc="Yaha best time check karein"
              voice="Yahan aap dekh sakte hain ki kaunsa samay sabse sasta hai. Is samay ride lene par aapko kam paise dene honge."
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function GuidePanel({
  icon,
  title,
  desc,
  voice,
}: {
  icon: string;
  title: string;
  desc: string;
  voice: string;
}) {
  return (
    <div className="bg-gray-900/60 border border-white/10 rounded-xl px-4 py-3 flex items-center gap-3">
      <span className="text-xl flex-shrink-0">{icon}</span>
      <div className="flex-1 min-w-0">
        <p className="text-xs font-semibold text-gray-300 truncate">{title}</p>
        <p className="text-xs text-gray-500 truncate">{desc}</p>
      </div>
      <button
        onClick={() => speak(voice)}
        className="flex-shrink-0 text-blue-400 hover:text-blue-200 transition-colors text-base"
        title="Sunein"
      >
        🔊
      </button>
    </div>
  );
}
