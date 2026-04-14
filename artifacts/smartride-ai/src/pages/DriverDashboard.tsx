import { useEffect, useState } from "react";
import { speak } from "@/lib/voice";
import {
  DRIVER_RIDE_OFFER,
  PICKUP_LOCATION,
  DROPOFF_LOCATION,
  DRIVER_LOCATION,
} from "@/lib/mockData";
import { isNightTime } from "@/lib/nightSafety";
import { LeafletMap } from "@/components/LeafletMap";

interface DriverDashboardProps {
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
      className={`flex items-center gap-2 px-3 py-2 rounded-full text-xs font-semibold text-white shadow-xl transition-all duration-200 active:scale-95 ${flash ? "scale-105" : ""} ${className}`}
      style={{
        background: "rgba(10,15,30,0.75)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        border: "1px solid rgba(255,255,255,0.14)",
        boxShadow: "0 4px 20px rgba(0,0,0,0.5)",
      }}
    >
      <span className="text-sm">{icon}</span>
      <span className="text-white/90">{text}</span>
      <span className="text-green-400 text-xs">🔊</span>
    </button>
  );
}

export default function DriverDashboard({ onBack }: DriverDashboardProps) {
  const [accepted, setAccepted] = useState(false);
  const [nightMode] = useState(isNightTime());
  const offer = DRIVER_RIDE_OFFER;
  const profitPercent = Math.round((offer.profit / offer.fare) * 100);

  useEffect(() => {
    const timer = setTimeout(() => {
      speak(
        "Namaste! Ek nayi ride available hai. Map mein pickup aur drop point dikh rahe hain. Ride details neeche dekho."
      );
    }, 700);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (accepted) {
      speak(
        `Ride accept kar li! ${offer.passengerName} ko ${offer.pickupArea} se ${offer.dropArea} le jaana hai. Is ride se aapko ${offer.profit} rupaye ka fayda hoga!`
      );
    }
  }, [accepted]);

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-gray-950">
      {/* ─── FULL SCREEN MAP ─── */}
      <div className="absolute inset-0 z-0">
        <LeafletMap
          mode="driver"
          driverLat={DRIVER_LOCATION.lat}
          driverLng={DRIVER_LOCATION.lng}
          pickupLat={PICKUP_LOCATION.lat}
          pickupLng={PICKUP_LOCATION.lng}
          pickupName={PICKUP_LOCATION.name}
          dropLat={DROPOFF_LOCATION.lat}
          dropLng={DROPOFF_LOCATION.lng}
          dropName={DROPOFF_LOCATION.name}
        />
      </div>

      {/* ─── GRADIENT OVERLAY (bottom) ─── */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background:
            "linear-gradient(to top, rgba(2,6,23,0.6) 0%, transparent 45%)",
        }}
      />

      {/* ─── TOP BAR ─── */}
      <div className="absolute top-4 left-4 right-4 z-20 flex items-center gap-3">
        <button
          onClick={onBack}
          className="flex items-center justify-center w-10 h-10 rounded-2xl text-white shadow-xl transition-all active:scale-90"
          style={{
            background: "rgba(10,15,30,0.78)",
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
            background: "rgba(10,15,30,0.78)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.12)",
          }}
        >
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          <p className="text-white text-sm font-semibold">Nayi Ride Available!</p>
          <span
            className="ml-auto text-xs font-semibold px-2 py-0.5 rounded-full"
            style={{
              background: "rgba(34,197,94,0.2)",
              color: "#4ade80",
              border: "1px solid rgba(34,197,94,0.3)",
            }}
          >
            NEW
          </span>
        </div>

        {/* Driver profile bubble */}
        <div
          className="flex flex-col items-center justify-center w-10 h-10 rounded-2xl shadow-xl"
          style={{
            background: "rgba(21,128,61,0.6)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            border: "1px solid rgba(74,222,128,0.25)",
          }}
        >
          <span className="text-lg">🚗</span>
        </div>
      </div>

      {/* ─── NIGHT BANNER ─── */}
      {nightMode && (
        <div
          className="absolute top-20 left-4 right-4 z-20 flex items-center gap-2 px-4 py-2.5 rounded-2xl"
          style={{
            background: "rgba(120,53,15,0.75)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            border: "1px solid rgba(251,191,36,0.25)",
          }}
        >
          <span className="text-amber-300 text-sm font-semibold">
            🌙 Night Safety Mode — Surakshit raaste chunein
          </span>
        </div>
      )}

      {/* ─── FLOATING HINTS ─── */}
      <div className="absolute top-24 left-4 z-20 flex flex-col gap-2">
        <HintBubble
          icon="🗺️"
          text="Pickup aur drop yahan hain"
          voice="Map mein green marker pickup point hai aur red marker drop point hai. Neeli line route dikhati hai."
        />
        <HintBubble
          icon="💰"
          text="Profit card neeche hai"
          voice="Neeche profit card mein aapka total fayda likha hai. Green number profit hai."
        />
      </div>

      {/* ─── BOTTOM PROFIT CARD ─── */}
      <div className="absolute bottom-4 left-4 right-4 z-20">
        <div
          className="rounded-[24px] p-5 shadow-2xl"
          style={{
            background: "rgba(5,8,22,0.84)",
            backdropFilter: "blur(28px)",
            WebkitBackdropFilter: "blur(28px)",
            border: "1px solid rgba(34,197,94,0.2)",
            boxShadow:
              "0 12px 48px rgba(0,0,0,0.65), 0 0 0 1px rgba(34,197,94,0.08), inset 0 1px 0 rgba(255,255,255,0.05)",
          }}
        >
          {/* Passenger + route */}
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-gray-400 text-xs mb-0.5">Passenger</p>
              <p className="text-white font-bold text-base">{offer.passengerName}</p>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-green-400 text-xs font-medium">📍 {offer.pickupArea}</span>
                <span className="text-gray-600 text-xs">→</span>
                <span className="text-red-400 text-xs font-medium">🏁 {offer.dropArea}</span>
              </div>
            </div>
            <button
              onClick={() =>
                speak(
                  `${offer.passengerName} ko ${offer.pickupArea} se ${offer.dropArea} le jaana hai. Doori ${offer.distance} kilometer hai.`
                )
              }
              className="w-9 h-9 flex items-center justify-center rounded-xl text-base"
              style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.1)" }}
            >
              🔊
            </button>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-3 gap-2.5 mb-4">
            {[
              { label: "Doori", value: `${offer.distance}`, unit: "km", color: "text-white" },
              { label: "Kiraya", value: `₹${offer.fare}`, unit: "total", color: "text-amber-300" },
              { label: "Fuel Cost", value: `₹${offer.fuelCost}`, unit: "kharcha", color: "text-red-400" },
            ].map((item) => (
              <div
                key={item.label}
                className="text-center rounded-2xl py-3"
                style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.07)" }}
              >
                <p className="text-gray-400 text-xs mb-1">{item.label}</p>
                <p className={`font-bold text-lg leading-tight ${item.color}`}>{item.value}</p>
                <p className="text-gray-600 text-xs">{item.unit}</p>
              </div>
            ))}
          </div>

          {/* Profit highlight */}
          <div
            className="rounded-2xl px-4 py-4 mb-4"
            style={{
              background: "rgba(21,128,61,0.18)",
              border: "1px solid rgba(34,197,94,0.25)",
            }}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="text-base">💰</span>
                <p className="text-gray-300 text-sm font-semibold">Aapka Fayda (Profit)</p>
              </div>
              <button
                onClick={() =>
                  speak(`Is ride se aapko ${offer.profit} rupaye ka fayda hoga!`)
                }
                className="text-green-400 text-xs flex items-center gap-1"
              >
                🔊 Sunein
              </button>
            </div>
            <p className="text-gray-500 text-xs mb-3">
              ₹{offer.fare} kiraya − ₹{offer.fuelCost} fuel = fayda
            </p>
            <div className="flex items-end gap-3 mb-3">
              <p className="text-5xl font-bold text-green-400">₹{offer.profit}</p>
              <span
                className="mb-1.5 text-xs px-2 py-0.5 rounded-full font-semibold"
                style={{
                  background: "rgba(34,197,94,0.2)",
                  color: "#4ade80",
                  border: "1px solid rgba(34,197,94,0.3)",
                }}
              >
                {profitPercent}% margin
              </span>
            </div>
            <div
              className="h-2 rounded-full overflow-hidden"
              style={{ background: "rgba(255,255,255,0.08)" }}
            >
              <div
                className="h-full rounded-full transition-all duration-1000"
                style={{
                  width: `${profitPercent}%`,
                  background: "linear-gradient(to right, #16a34a, #4ade80)",
                }}
              />
            </div>
          </div>

          {/* Accept button */}
          {!accepted ? (
            <button
              onClick={() => setAccepted(true)}
              className="w-full font-bold py-4 rounded-2xl text-white text-lg transition-all active:scale-[0.98] shadow-xl"
              style={{
                background: "linear-gradient(135deg, #16a34a 0%, #22c55e 100%)",
                boxShadow: "0 8px 24px rgba(34,197,94,0.35)",
              }}
            >
              ✅ Ride Accept Karein
            </button>
          ) : (
            <div
              className="w-full py-4 rounded-2xl text-center"
              style={{
                background: "rgba(21,128,61,0.25)",
                border: "1px solid rgba(34,197,94,0.35)",
              }}
            >
              <p className="text-green-400 font-bold text-lg">✅ Ride Accept Ho Gayi!</p>
              <p className="text-green-300/80 text-sm mt-0.5">{offer.passengerName} ka intezaar karein</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
