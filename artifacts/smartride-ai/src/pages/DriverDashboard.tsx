import { useEffect, useState } from "react";
import { speak } from "@/lib/voice";
import { DRIVER_RIDE_OFFER } from "@/lib/mockData";
import { isNightTime } from "@/lib/nightSafety";
import { NightSafetyBanner } from "@/components/NightSafetyBanner";
import { VoiceButton } from "@/components/VoiceButton";

interface DriverDashboardProps {
  onBack: () => void;
}

export default function DriverDashboard({ onBack }: DriverDashboardProps) {
  const [accepted, setAccepted] = useState(false);
  const [nightMode] = useState(isNightTime());
  const offer = DRIVER_RIDE_OFFER;

  useEffect(() => {
    const timer = setTimeout(() => {
      speak("Namaste! Main aapko ride lene mein madad karunga");
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (accepted) {
      speak(
        `Aapne ride accept kar li hai. ${offer.passengerName} ko ${offer.pickupArea} se ${offer.dropArea} le jaana hai. Aapko ${offer.profit} rupaye ka fayda hoga.`
      );
    }
  }, [accepted, offer]);

  const profitPercent = Math.round((offer.profit / offer.fare) * 100);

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
          <span className="text-xl">🚗</span>
          <div>
            <p className="font-bold text-sm">Driver Dashboard</p>
            <p className="text-gray-400 text-xs">Aaj ki rides aur kamaai</p>
          </div>
        </div>
        <button
          onClick={() =>
            speak(
              `Is ride se aapko ${offer.profit} rupaye ka fayda hoga. Kiraya ${offer.fare} aur fuel cost ${offer.fuelCost} rupaye hai.`
            )
          }
          className="ml-auto flex items-center gap-1.5 bg-green-600/20 border border-green-500/30 rounded-xl px-3 py-2 text-green-300 hover:bg-green-600/30 transition-colors text-xs"
        >
          <span>🔊</span>
          <span>Sunein</span>
        </button>
      </header>

      <div className="flex-1 px-4 py-4 flex flex-col gap-4 max-w-lg mx-auto w-full">
        {nightMode && <NightSafetyBanner />}

        <div className="bg-gray-900 border border-white/10 rounded-2xl px-4 py-4">
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-2">
              <span>👋</span>
              <p className="font-bold text-base">Nayi Ride Available!</p>
            </div>
            <span className="bg-green-500/20 text-green-400 text-xs font-semibold border border-green-500/30 rounded-full px-2 py-0.5">
              New
            </span>
          </div>
          <p className="text-gray-400 text-sm ml-7">Yeh ride aapke liye kaafi faaydemand hai</p>
        </div>

        <div className="bg-gradient-to-br from-green-950/50 to-gray-900 border border-green-500/20 rounded-2xl px-5 py-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-gray-400 text-xs mb-0.5">Passenger</p>
              <p className="font-bold text-lg">{offer.passengerName}</p>
            </div>
            <VoiceButton
              text={`${offer.passengerName} ko ${offer.pickupArea} se ${offer.dropArea} le jaana hai. Doori ${offer.distance} kilometer hai.`}
              label="Sunein"
            />
          </div>

          <div className="flex items-center gap-2 bg-gray-800/50 rounded-xl px-4 py-3 mb-4">
            <div className="flex-1">
              <p className="text-xs text-gray-400 mb-0.5">Pickup</p>
              <p className="text-sm font-semibold text-green-300">📍 {offer.pickupArea}</p>
            </div>
            <span className="text-gray-600">→</span>
            <div className="flex-1 text-right">
              <p className="text-xs text-gray-400 mb-0.5">Drop</p>
              <p className="text-sm font-semibold text-blue-300">🏁 {offer.dropArea}</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-4">
            <div className="bg-white/5 rounded-xl p-3 text-center border border-white/10">
              <p className="text-xs text-gray-400 mb-1">Doori</p>
              <p className="text-xl font-bold text-white">{offer.distance}</p>
              <p className="text-xs text-gray-500">km</p>
            </div>
            <div className="bg-white/5 rounded-xl p-3 text-center border border-white/10">
              <p className="text-xs text-gray-400 mb-1">Kiraya</p>
              <p className="text-xl font-bold text-amber-300">₹{offer.fare}</p>
              <p className="text-xs text-gray-500">total</p>
            </div>
            <div className="bg-white/5 rounded-xl p-3 text-center border border-white/10">
              <p className="text-xs text-gray-400 mb-1">Fuel</p>
              <p className="text-xl font-bold text-red-400">₹{offer.fuelCost}</p>
              <p className="text-xs text-gray-500">cost</p>
            </div>
          </div>

          <div className="bg-green-950/50 border border-green-500/30 rounded-xl px-5 py-4 mb-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-base">💰</span>
                  <p className="text-sm font-semibold text-gray-300">Aapka Fayda (Profit)</p>
                </div>
                <p className="text-xs text-gray-500">
                  Kiraya ₹{offer.fare} − Fuel ₹{offer.fuelCost}
                </p>
              </div>
              <VoiceButton
                text={`Is ride se aapko ${offer.profit} rupaye ka fayda hoga`}
                label="Sunein"
              />
            </div>
            <div className="mt-3 flex items-end gap-3">
              <p className="text-4xl font-bold text-green-400">₹{offer.profit}</p>
              <div className="mb-1">
                <span className="text-xs bg-green-500/20 text-green-300 border border-green-500/30 rounded-full px-2 py-0.5">
                  {profitPercent}% margin
                </span>
              </div>
            </div>
            <div className="mt-3 bg-gray-900/50 rounded-lg h-2 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-green-500 to-green-400 rounded-lg transition-all duration-700"
                style={{ width: `${profitPercent}%` }}
              />
            </div>
          </div>

          {!accepted ? (
            <button
              onClick={() => setAccepted(true)}
              className="w-full bg-green-600 hover:bg-green-500 active:scale-95 text-white font-bold py-4 rounded-xl transition-all text-lg shadow-lg shadow-green-500/20"
            >
              ✅ Ride Accept Karein
            </button>
          ) : (
            <div className="w-full bg-green-600/20 border border-green-500/30 rounded-xl py-4 text-center">
              <p className="text-green-400 font-bold text-lg">✅ Ride Accept Ho Gayi!</p>
              <p className="text-green-300 text-sm mt-1">
                {offer.passengerName} ka wait karein
              </p>
            </div>
          )}
        </div>

        <div className="bg-gray-900 border border-white/10 rounded-2xl px-4 py-4">
          <div className="flex items-center gap-2 mb-3">
            <span>📊</span>
            <p className="text-sm font-semibold">Profit Formula</p>
            <VoiceButton
              text="Profit formula: Kiraya minus Doori multiply Fuel cost. Jitni zyada doori, utna zyada fuel lagega."
              label="Samjhaao"
            />
          </div>
          <div className="bg-gray-800/50 rounded-xl px-4 py-3 font-mono text-sm text-center">
            <span className="text-amber-300">₹{offer.fare}</span>
            <span className="text-gray-400"> − </span>
            <span className="text-gray-300">({offer.distance} × ₹8)</span>
            <span className="text-gray-400"> = </span>
            <span className="text-green-400 font-bold">₹{offer.profit}</span>
          </div>
          <p className="text-xs text-gray-500 text-center mt-2">
            Profit = Kiraya − (Doori × Fuel Rate)
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="bg-gray-900 border border-white/10 rounded-xl p-4 text-center">
            <p className="text-2xl font-bold text-white">0</p>
            <p className="text-xs text-gray-400 mt-0.5">Aaj ki Rides</p>
          </div>
          <div className="bg-gray-900 border border-white/10 rounded-xl p-4 text-center">
            <p className="text-2xl font-bold text-green-400">₹0</p>
            <p className="text-xs text-gray-400 mt-0.5">Aaj ki Kamaai</p>
          </div>
        </div>
      </div>
    </div>
  );
}
