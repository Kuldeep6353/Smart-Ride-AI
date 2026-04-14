import React from "react";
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

/* ── iOS Glass style tokens ───────────────────────────────── */
const glass = {
  background: "rgba(255,255,255,0.1)",
  backdropFilter: "blur(20px)",
  WebkitBackdropFilter: "blur(20px)",
  border: "1px solid rgba(255,255,255,0.18)",
  borderRadius: "20px",
  boxShadow:
    "0 8px 32px rgba(0,0,0,0.28), inset 0 1px 0 rgba(255,255,255,0.12)",
} as React.CSSProperties;

const glassDark = {
  background: "rgba(5,10,25,0.72)",
  backdropFilter: "blur(24px)",
  WebkitBackdropFilter: "blur(24px)",
  border: "1px solid rgba(255,255,255,0.1)",
  borderRadius: "20px",
  boxShadow:
    "0 12px 48px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.06)",
} as React.CSSProperties;

const glassGreen = {
  background: "rgba(21,128,61,0.18)",
  backdropFilter: "blur(24px)",
  WebkitBackdropFilter: "blur(24px)",
  border: "1px solid rgba(74,222,128,0.22)",
  borderRadius: "20px",
  boxShadow:
    "0 12px 48px rgba(0,0,0,0.5), 0 0 0 1px rgba(34,197,94,0.06), inset 0 1px 0 rgba(255,255,255,0.06)",
} as React.CSSProperties;

/* ── Hint Bubble ──────────────────────────────────────────── */
function HintBubble({
  icon,
  text,
  voice,
}: {
  icon: string;
  text: string;
  voice: string;
}) {
  const [active, setActive] = useState(false);
  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        speak(voice);
        setActive(true);
        setTimeout(() => setActive(false), 600);
      }}
      style={{
        ...glass,
        borderRadius: "999px",
        transition: "transform 0.18s ease, box-shadow 0.18s ease",
        transform: active ? "scale(1.07)" : "scale(1)",
      }}
      className="flex items-center gap-2 px-3 py-1.5 text-xs font-semibold text-white shadow-lg"
    >
      <span>{icon}</span>
      <span className="text-white/90">{text}</span>
      <span className="text-green-400 text-[10px]">🔊</span>
    </button>
  );
}

/* ── Stat Pill ────────────────────────────────────────────── */
function StatPill({
  label,
  value,
  color,
  sub,
}: {
  label: string;
  value: string;
  color: string;
  sub?: string;
}) {
  return (
    <div
      className="flex flex-col items-center justify-center flex-1 rounded-2xl py-2.5"
      style={{
        background: "rgba(255,255,255,0.06)",
        border: "1px solid rgba(255,255,255,0.09)",
      }}
    >
      <p className="text-gray-400 text-[10px] font-medium mb-0.5">{label}</p>
      <p className={`font-bold text-sm leading-tight ${color}`}>{value}</p>
      {sub && <p className="text-gray-600 text-[10px] mt-0.5">{sub}</p>}
    </div>
  );
}

/* ── Main Component ───────────────────────────────────────── */
export default function DriverDashboard({ onBack }: DriverDashboardProps) {
  const [accepted, setAccepted] = useState(false);
  const [nightMode] = useState(isNightTime());
  const [cardExpanded, setCardExpanded] = useState(true);
  const [bubbleHovered, setBubbleHovered] = useState(false);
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
        `Ride accept kar li! ${offer.passengerName} ko ${offer.pickupArea} se ${offer.dropArea} le jaana hai. Aapka fayda ${offer.profit} rupaye hoga!`
      );
    }
  }, [accepted]);

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-gray-950 select-none">
      {/* ─── FULL-SCREEN MAP ─── */}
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

      {/* ─── COLLAPSE CAPTURE OVERLAY ─── */}
      {/* Sits between map (z-0) and floating UI (z-20). Clicking collapses card. */}
      <div
        className="absolute inset-0 z-[10]"
        style={{
          pointerEvents: cardExpanded ? "auto" : "none",
          cursor: cardExpanded ? "pointer" : "default",
          background: cardExpanded
            ? "linear-gradient(to top, rgba(2,6,23,0.35) 0%, transparent 55%)"
            : "none",
          transition: "background 0.3s ease",
        }}
        onClick={() => cardExpanded && setCardExpanded(false)}
      />

      {/* ─── TOP BAR ─── */}
      <div className="absolute top-4 left-4 right-4 z-20 flex items-center gap-2.5">
        {/* Back */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onBack();
          }}
          style={{ ...glass, borderRadius: "14px", transition: "transform 0.15s ease, box-shadow 0.15s ease" }}
          className="w-10 h-10 flex items-center justify-center text-white font-bold text-lg shadow-xl hover:scale-105 active:scale-95"
        >
          ←
        </button>

        {/* Title pill */}
        <div
          style={{ ...glassDark, borderRadius: "16px" }}
          className="flex items-center gap-2.5 px-4 py-2.5 flex-1 shadow-xl"
        >
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse flex-shrink-0" />
          <p className="text-white text-sm font-semibold truncate">
            {accepted ? `En route to ${offer.pickupArea}` : "Nayi Ride Available!"}
          </p>
          <span
            className="ml-auto text-[10px] font-bold px-2 py-0.5 rounded-full flex-shrink-0"
            style={{
              background: accepted ? "rgba(59,130,246,0.22)" : "rgba(34,197,94,0.22)",
              color: accepted ? "#93c5fd" : "#4ade80",
              border: accepted ? "1px solid rgba(59,130,246,0.35)" : "1px solid rgba(34,197,94,0.35)",
            }}
          >
            {accepted ? "LIVE" : "NEW"}
          </span>
        </div>

        {/* Profile bubble */}
        <div
          style={{
            ...glass,
            borderRadius: "14px",
            background: "rgba(21,128,61,0.5)",
            border: "1px solid rgba(74,222,128,0.28)",
          }}
          className="w-10 h-10 flex items-center justify-center shadow-xl"
        >
          <span className="text-lg">🚗</span>
        </div>
      </div>

      {/* ─── NIGHT BANNER ─── */}
      {nightMode && (
        <div
          className="absolute top-20 left-4 right-4 z-20 flex items-center gap-2 px-4 py-2 rounded-2xl"
          style={{ ...glass, background: "rgba(120,53,15,0.6)", border: "1px solid rgba(251,191,36,0.2)" }}
          onClick={(e) => e.stopPropagation()}
        >
          <span className="text-amber-300 text-sm font-semibold">
            🌙 Night Safety Mode — Surakshit raaste chunein
          </span>
        </div>
      )}

      {/* ─── FLOATING HINTS (top-left) ─── */}
      <div
        className="absolute z-20 flex flex-col gap-2"
        style={{ top: nightMode ? "96px" : "80px", left: "16px" }}
        onClick={(e) => e.stopPropagation()}
      >
        <HintBubble
          icon="🗺️"
          text="Route dekh lo"
          voice="Map mein green marker pickup point hai aur red marker drop point hai. Neeli dashed line aapka route dikhati hai."
        />
        {!cardExpanded && (
          <HintBubble
            icon="💳"
            text="Card tap karein"
            voice="Neeche wale green circle ko tap karein. Ride ki poori details dekhein."
          />
        )}
      </div>

      {/* ─── EXPANDED CARD (bottom-center, Uber-style) ─── */}
      <div
        className="absolute left-4 right-4 z-20"
        style={{
          bottom: "16px",
          transition: "opacity 0.3s ease, transform 0.3s ease",
          opacity: cardExpanded ? 1 : 0,
          transform: cardExpanded ? "translateY(0)" : "translateY(110%)",
          pointerEvents: cardExpanded ? "auto" : "none",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={glassGreen} className="p-4">
          {/* Drag handle */}
          <div className="flex justify-center mb-3">
            <div
              className="w-10 h-1 rounded-full"
              style={{ background: "rgba(255,255,255,0.2)" }}
            />
          </div>

          {/* Passenger row */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex-1 min-w-0">
              <p className="text-gray-400 text-[10px] font-medium mb-0.5">Passenger</p>
              <p className="text-white font-bold text-sm">{offer.passengerName}</p>
              <div className="flex items-center gap-1.5 mt-0.5 flex-wrap">
                <span className="text-green-400 text-[11px] font-medium">📍 {offer.pickupArea}</span>
                <span className="text-gray-600 text-[11px]">→</span>
                <span className="text-red-400 text-[11px] font-medium">🏁 {offer.dropArea}</span>
              </div>
            </div>
            <button
              onClick={() =>
                speak(
                  `${offer.passengerName} ko ${offer.pickupArea} se ${offer.dropArea} le jaana hai. Doori ${offer.distance} kilometer hai.`
                )
              }
              className="w-9 h-9 flex items-center justify-center rounded-2xl text-base ml-3 flex-shrink-0 hover:scale-105 active:scale-95 transition-transform"
              style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.15)" }}
            >
              🔊
            </button>
          </div>

          {/* Stats row */}
          <div className="flex gap-2 mb-3">
            <StatPill label="Doori" value={`${offer.distance}km`} color="text-white" />
            <StatPill label="Kiraya" value={`₹${offer.fare}`} color="text-amber-300" sub="total" />
            <StatPill label="Fuel" value={`₹${offer.fuelCost}`} color="text-red-400" sub="kharcha" />
            <StatPill label="Profit" value={`₹${offer.profit}`} color="text-green-400" sub={`${profitPercent}%`} />
          </div>

          {/* Profit bar */}
          <div className="mb-3 px-0.5">
            <div className="flex items-center justify-between mb-1">
              <span className="text-gray-400 text-[10px]">Profit margin</span>
              <span className="text-green-400 text-[10px] font-semibold">{profitPercent}%</span>
            </div>
            <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.08)" }}>
              <div
                className="h-full rounded-full"
                style={{
                  width: `${profitPercent}%`,
                  background: "linear-gradient(to right, #16a34a, #4ade80)",
                  transition: "width 1.2s ease",
                }}
              />
            </div>
          </div>

          {/* Accept / Accepted */}
          {!accepted ? (
            <button
              onClick={() => setAccepted(true)}
              className="w-full font-bold py-3.5 text-white text-base rounded-2xl transition-all hover:scale-[1.02] active:scale-[0.98] shadow-xl"
              style={{
                background: "linear-gradient(135deg, #16a34a 0%, #22c55e 100%)",
                boxShadow:
                  "0 6px 20px rgba(34,197,94,0.4), inset 0 1px 0 rgba(255,255,255,0.25)",
              }}
            >
              ✅ Ride Accept Karein
            </button>
          ) : (
            <div
              className="w-full py-3.5 rounded-2xl text-center"
              style={{
                background: "rgba(21,128,61,0.28)",
                border: "1px solid rgba(34,197,94,0.35)",
              }}
            >
              <p className="text-green-400 font-bold text-sm">✅ Ride Accept Ho Gayi!</p>
              <p className="text-green-300/70 text-xs mt-0.5">{offer.passengerName} ka intezaar karein</p>
            </div>
          )}
        </div>
      </div>

      {/* ─── COLLAPSED BUBBLE (bottom-right) ─── */}
      <button
        onMouseEnter={() => setBubbleHovered(true)}
        onMouseLeave={() => setBubbleHovered(false)}
        onClick={(e) => {
          e.stopPropagation();
          setCardExpanded(true);
        }}
        className="absolute z-20 flex flex-col items-center justify-center"
        style={{
          right: "20px",
          bottom: "24px",
          width: "72px",
          height: "72px",
          borderRadius: "50%",
          background: "rgba(5,46,22,0.88)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          border: "2px solid rgba(74,222,128,0.4)",
          boxShadow: bubbleHovered
            ? "0 8px 32px rgba(34,197,94,0.5), 0 0 0 4px rgba(34,197,94,0.15)"
            : "0 8px 28px rgba(34,197,94,0.3)",
          transition:
            "opacity 0.3s ease, transform 0.3s ease, box-shadow 0.2s ease",
          opacity: cardExpanded ? 0 : 1,
          transform: cardExpanded
            ? "scale(0.6) translateY(20px)"
            : bubbleHovered
            ? "scale(1.07)"
            : "scale(1)",
          pointerEvents: cardExpanded ? "none" : "auto",
        }}
        aria-label="Ride details dekhein"
      >
        <span className="text-base leading-none mb-0.5">💰</span>
        <span className="text-green-300 font-black text-sm leading-none">
          ₹{offer.profit}
        </span>
        <span className="text-green-500 text-[9px] font-medium mt-0.5">profit</span>
      </button>

      {/* ─── COLLAPSED: tap anywhere hint ─── */}
      {!cardExpanded && (
        <div
          className="absolute bottom-28 right-4 z-20 pointer-events-none"
          style={{
            opacity: 0.85,
            animation: "fadeInUp 0.4s ease both",
          }}
        >
          <div
            style={{ ...glass, borderRadius: "999px", padding: "4px 12px" }}
            className="text-[10px] text-white/70 font-medium whitespace-nowrap"
          >
            tap to expand ↑
          </div>
        </div>
      )}
    </div>
  );
}
