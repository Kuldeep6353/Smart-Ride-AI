import React from "react";
import { useEffect, useState } from "react";
import { speak } from "@/lib/voice";
import { NEARBY_DRIVERS, CHEAPEST_TIME, type Driver } from "@/lib/mockData";
import { isNightTime } from "@/lib/nightSafety";
import { LeafletMap } from "@/components/LeafletMap";

interface CustomerDashboardProps {
  onBack: () => void;
}

/* ── iOS Glass tokens (matches DriverDashboard exactly) ─── */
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

const glassBlue = {
  background: "rgba(30,64,175,0.2)",
  backdropFilter: "blur(24px)",
  WebkitBackdropFilter: "blur(24px)",
  border: "1px solid rgba(96,165,250,0.22)",
  borderRadius: "20px",
  boxShadow:
    "0 12px 48px rgba(0,0,0,0.5), 0 0 0 1px rgba(59,130,246,0.06), inset 0 1px 0 rgba(255,255,255,0.06)",
} as React.CSSProperties;

/* ── Hint Bubble ─────────────────────────────────────────── */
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
      <span className="text-blue-300 text-[10px]">🔊</span>
    </button>
  );
}

/* ── Stat Pill ───────────────────────────────────────────── */
function StatPill({
  label,
  value,
  color,
}: {
  label: string;
  value: string;
  color: string;
}) {
  return (
    <div
      className="flex flex-col items-center justify-center flex-1 rounded-2xl py-2"
      style={{
        background: "rgba(255,255,255,0.07)",
        border: "1px solid rgba(255,255,255,0.1)",
      }}
    >
      <p className="text-gray-400 text-[10px] font-medium mb-0.5">{label}</p>
      <p className={`font-bold text-sm leading-tight ${color}`}>{value}</p>
    </div>
  );
}

/* ── Main Component ──────────────────────────────────────── */
export default function CustomerDashboard({ onBack }: CustomerDashboardProps) {
  const [selectedDriver, setSelectedDriver] = useState<Driver | null>(null);
  const [booked, setBooked] = useState(false);
  const [nightMode] = useState(isNightTime());
  const [panelExpanded, setPanelExpanded] = useState(true);
  const [bubbleHovered, setBubbleHovered] = useState(false);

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
    <div className="relative w-screen h-screen overflow-hidden bg-gray-950 select-none">
      {/* ─── FULL SCREEN MAP ─── */}
      <div className="absolute inset-0 z-0">
        <LeafletMap
          mode="customer"
          drivers={NEARBY_DRIVERS}
          selectedDriverId={selectedDriver?.id ?? null}
          onDriverSelect={handleDriverSelect}
        />
      </div>

      {/* ─── COLLAPSE CAPTURE OVERLAY ─── */}
      <div
        className="absolute inset-0 z-[10]"
        style={{
          pointerEvents: panelExpanded ? "auto" : "none",
          cursor: panelExpanded ? "pointer" : "default",
          background: panelExpanded
            ? "linear-gradient(to left, rgba(2,6,23,0.25) 0%, transparent 45%)"
            : "none",
          transition: "background 0.3s ease",
        }}
        onClick={() => panelExpanded && setPanelExpanded(false)}
      />

      {/* ─── TOP BAR ─── */}
      <div className="absolute top-4 left-4 right-4 z-20 flex items-center gap-2.5">
        {/* Back */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onBack();
          }}
          style={{ ...glass, borderRadius: "14px", transition: "transform 0.15s ease" }}
          className="w-10 h-10 flex items-center justify-center text-white font-bold text-lg shadow-xl hover:scale-105 active:scale-90"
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
            {booked
              ? "Driver aa raha hai!"
              : selectedDriver
              ? `${selectedDriver.name} selected`
              : "Aas-Paas Drivers"}
          </p>
          <span
            className="ml-auto text-[10px] font-bold px-2 py-0.5 rounded-full flex-shrink-0"
            style={{
              background: booked
                ? "rgba(34,197,94,0.22)"
                : "rgba(59,130,246,0.22)",
              color: booked ? "#4ade80" : "#93c5fd",
              border: booked
                ? "1px solid rgba(34,197,94,0.35)"
                : "1px solid rgba(59,130,246,0.35)",
            }}
          >
            {booked ? "BOOKED" : `${NEARBY_DRIVERS.length} nearby`}
          </span>
        </div>

        {/* Circular profile avatar */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            speak("Yeh aapka profile hai. Aap yahan apni details dekh sakte hain.");
          }}
          style={{
            ...glass,
            borderRadius: "50%",
            background: "rgba(37,99,235,0.5)",
            border: "1px solid rgba(96,165,250,0.3)",
            transition: "transform 0.15s ease, box-shadow 0.15s ease",
          }}
          className="w-10 h-10 flex items-center justify-center shadow-xl hover:scale-105 active:scale-90"
        >
          <span className="text-lg">👤</span>
        </button>
      </div>

      {/* ─── NIGHT BANNER ─── */}
      {nightMode && (
        <div
          className="absolute top-20 left-4 right-4 z-20 flex items-center gap-2 px-4 py-2 rounded-2xl"
          style={{
            ...glass,
            background: "rgba(120,53,15,0.6)",
            border: "1px solid rgba(251,191,36,0.2)",
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <span className="text-amber-300 text-sm font-semibold">
            🌙 Night Safety Mode — Surakshit raasta chunein
          </span>
          <button
            onClick={() =>
              speak(
                "Raat ke samay surakshit raaste chunein. Night safety mode active hai."
              )
            }
            className="ml-auto text-amber-400"
          >
            🔊
          </button>
        </div>
      )}

      {/* ─── FLOATING HINT BUBBLES (top-left) ─── */}
      <div
        className="absolute z-20 flex flex-col gap-2"
        style={{ top: nightMode ? "92px" : "76px", left: "16px" }}
        onClick={(e) => e.stopPropagation()}
      >
        <HintBubble
          icon="🗺️"
          text="Yaha driver select karein"
          voice="Yeh map hai. Yahan aapke aas paas ke saare drivers dikhte hain. Kisi bhi driver ko tap karein."
        />
        {!panelExpanded && (
          <HintBubble
            icon="📋"
            text="List tap karein"
            voice="Daayein taraf ka circle tap karein. Driver list dobara dekhein."
          />
        )}
      </div>

      {/* ─── RIGHT SIDE DRIVER LIST PANEL (expanded) ─── */}
      <div
        className="absolute top-20 right-4 z-20 w-60"
        style={{
          bottom: selectedDriver ? "190px" : "80px",
          transition: "opacity 0.3s ease, transform 0.3s ease",
          opacity: panelExpanded ? 1 : 0,
          transform: panelExpanded ? "translateX(0)" : "translateX(110%)",
          pointerEvents: panelExpanded ? "auto" : "none",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={glassBlue}
          className="h-full overflow-hidden flex flex-col"
        >
          {/* Panel header */}
          <div
            className="flex items-center justify-between px-3 py-2.5"
            style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}
          >
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
              <p className="text-white text-xs font-bold">Drivers</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() =>
                  speak(
                    "Yahan se koi bhi driver chunein. Har driver ka time aur kiraya likha hai."
                  )
                }
                className="text-blue-300 text-xs hover:text-blue-200"
              >
                🔊
              </button>
              {/* Collapse arrow */}
              <button
                onClick={() => setPanelExpanded(false)}
                className="text-gray-400 hover:text-white text-xs transition-colors"
                title="Collapse"
              >
                ✕
              </button>
            </div>
          </div>

          {/* Driver cards */}
          <div className="flex-1 overflow-y-auto px-2.5 py-2 flex flex-col gap-1.5">
            {NEARBY_DRIVERS.map((driver) => {
              const isSel = selectedDriver?.id === driver.id;
              return (
                <button
                  key={driver.id}
                  onClick={() => handleDriverSelect(driver)}
                  className="w-full text-left rounded-2xl px-3 py-2.5 transition-all duration-200"
                  style={{
                    background: isSel
                      ? "rgba(245,158,11,0.18)"
                      : "rgba(255,255,255,0.06)",
                    border: isSel
                      ? "1px solid rgba(245,158,11,0.4)"
                      : "1px solid rgba(255,255,255,0.08)",
                    transform: isSel ? "scale(1.02)" : "scale(1)",
                    transition: "all 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                    if (!isSel)
                      (e.currentTarget as HTMLElement).style.transform =
                        "scale(1.03)";
                  }}
                  onMouseLeave={(e) => {
                    if (!isSel)
                      (e.currentTarget as HTMLElement).style.transform =
                        "scale(1)";
                  }}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white font-semibold text-xs">{driver.name}</p>
                      <p className="text-gray-400 text-[10px]">{driver.vehicle}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-amber-300 font-bold text-xs">₹{driver.fare}</p>
                      <p className="text-gray-500 text-[10px]">⏱ {driver.eta}m</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mt-1.5 text-[10px] text-gray-500">
                    <span>📍 {driver.distance}km</span>
                    <span>⭐ {driver.rating}</span>
                    {isSel && (
                      <span className="ml-auto text-amber-400 font-semibold text-[10px]">
                        ✓ Selected
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Panel hint */}
          <div
            className="px-3 py-2 text-center"
            style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
          >
            <p className="text-gray-600 text-[10px]">
              Driver chunein, phir ride book karein
            </p>
          </div>
        </div>
      </div>

      {/* ─── COLLAPSED PANEL BUBBLE (right side) ─── */}
      <button
        onMouseEnter={() => setBubbleHovered(true)}
        onMouseLeave={() => setBubbleHovered(false)}
        onClick={(e) => {
          e.stopPropagation();
          setPanelExpanded(true);
        }}
        className="absolute z-20 flex flex-col items-center justify-center"
        style={{
          right: "20px",
          top: "50%",
          transform: panelExpanded
            ? "translateY(-50%) scale(0.5)"
            : bubbleHovered
            ? "translateY(-50%) scale(1.08)"
            : "translateY(-50%) scale(1)",
          width: "64px",
          height: "64px",
          borderRadius: "50%",
          background: "rgba(30,64,175,0.85)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          border: "2px solid rgba(96,165,250,0.45)",
          boxShadow: bubbleHovered
            ? "0 8px 32px rgba(59,130,246,0.55), 0 0 0 4px rgba(59,130,246,0.15)"
            : "0 8px 28px rgba(59,130,246,0.35)",
          transition:
            "opacity 0.3s ease, transform 0.3s ease, box-shadow 0.2s ease",
          opacity: panelExpanded ? 0 : 1,
          pointerEvents: panelExpanded ? "none" : "auto",
        }}
        aria-label="Driver list dekhein"
      >
        <span className="text-lg leading-none mb-0.5">🚗</span>
        <span className="text-blue-200 font-black text-xs leading-none">
          {NEARBY_DRIVERS.length}
        </span>
        <span className="text-blue-400 text-[9px] font-medium mt-0.5">drivers</span>
      </button>

      {/* ─── COLLAPSED: expand hint ─── */}
      {!panelExpanded && (
        <div
          className="absolute z-20 pointer-events-none"
          style={{
            right: "88px",
            top: "50%",
            transform: "translateY(-50%)",
            opacity: 0.8,
            animation: "fadeInUp 0.4s ease both",
          }}
        >
          <div
            style={{ ...glass, borderRadius: "999px", padding: "4px 10px" }}
            className="text-[10px] text-white/70 font-medium whitespace-nowrap"
          >
            ← tap to expand
          </div>
        </div>
      )}

      {/* ─── BOTTOM SECTION ─── */}
      <div
        className="absolute left-4 z-20 flex flex-col gap-2.5"
        style={{
          bottom: "16px",
          right: panelExpanded ? "260px" : "16px",
          transition: "right 0.3s ease",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Cheapest time floating bar */}
        <div
          style={glassDark}
          className="flex items-center gap-3 px-4 py-3 shadow-xl"
        >
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <span className="text-lg flex-shrink-0">⏰</span>
            <div className="min-w-0">
              <p className="text-indigo-300 text-[10px] font-semibold">Sabse Sasta Samay</p>
              <p className="text-white font-bold text-xs truncate">
                {CHEAPEST_TIME.time} — ₹{CHEAPEST_TIME.fare} only
              </p>
            </div>
          </div>
          <button
            onClick={() =>
              speak(
                `Sabse sasta samay ${CHEAPEST_TIME.time} hai. Tab kiraya sirf ${CHEAPEST_TIME.fare} rupaye hoga. ${CHEAPEST_TIME.reason}.`
              )
            }
            className="text-indigo-400 text-sm flex-shrink-0 hover:scale-110 transition-transform"
          >
            🔊
          </button>
          <div
            className="flex-shrink-0 text-[10px] text-indigo-300 font-semibold px-2 py-0.5 rounded-full"
            style={{
              background: "rgba(99,102,241,0.15)",
              border: "1px solid rgba(99,102,241,0.25)",
            }}
          >
            💡 Best time
          </div>
        </div>

        {/* Selected driver booking card */}
        {selectedDriver && (
          <div
            style={{
              ...glassBlue,
              border: "1px solid rgba(245,158,11,0.3)",
              background: "rgba(30,20,5,0.65)",
              animation: "slideUp 0.3s ease both",
            }}
            className="p-4 shadow-2xl"
          >
            {/* Drag handle */}
            <div className="flex justify-center mb-3">
              <div
                className="w-10 h-1 rounded-full"
                style={{ background: "rgba(255,255,255,0.2)" }}
              />
            </div>

            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-amber-300 text-[10px] font-semibold mb-0.5">
                  Selected Driver
                </p>
                <p className="text-white font-bold text-sm">
                  {selectedDriver.name}
                </p>
                <p className="text-gray-400 text-[11px]">
                  {selectedDriver.vehicle} · ⭐ {selectedDriver.rating}
                </p>
              </div>
              <button
                onClick={() =>
                  speak(
                    `${selectedDriver.name} select hain. ${selectedDriver.eta} minute mein aayenge. Kiraya ${selectedDriver.fare} rupaye.`
                  )
                }
                className="w-9 h-9 flex items-center justify-center rounded-2xl text-base hover:scale-105 active:scale-90 transition-transform"
                style={{
                  background: "rgba(255,255,255,0.1)",
                  border: "1px solid rgba(255,255,255,0.15)",
                }}
              >
                🔊
              </button>
            </div>

            {/* Stats row */}
            <div className="flex gap-2 mb-3">
              <StatPill
                label="Kiraya"
                value={`₹${selectedDriver.fare}`}
                color="text-amber-300"
              />
              <StatPill
                label="ETA"
                value={`${selectedDriver.eta}m`}
                color="text-blue-300"
              />
              <StatPill
                label="Doori"
                value={`${selectedDriver.distance}km`}
                color="text-green-300"
              />
            </div>

            {!booked ? (
              <button
                onClick={handleBook}
                className="w-full font-bold py-3.5 text-white text-base rounded-2xl transition-all hover:scale-[1.02] active:scale-[0.98] shadow-xl"
                style={{
                  background:
                    "linear-gradient(135deg, #1d4ed8 0%, #2563eb 50%, #3b82f6 100%)",
                  boxShadow:
                    "0 6px 20px rgba(37,99,235,0.45), inset 0 1px 0 rgba(255,255,255,0.2)",
                }}
              >
                🚀 Ride Book Karein
              </button>
            ) : (
              <div
                className="w-full py-3.5 rounded-2xl text-center"
                style={{
                  background: "rgba(21,128,61,0.28)",
                  border: "1px solid rgba(34,197,94,0.35)",
                }}
              >
                <p className="text-green-400 font-bold text-sm">
                  ✅ Ride Book Ho Gayi!
                </p>
                <p className="text-green-300/70 text-xs mt-0.5">
                  {selectedDriver.name} aa raha hai...
                </p>
              </div>
            )}
          </div>
        )}

        {/* Mobile: driver scroll strip when no driver selected and panel collapsed */}
        {!selectedDriver && !panelExpanded && (
          <div
            style={glassDark}
            className="p-3 shadow-xl"
          >
            <p className="text-gray-400 text-[10px] font-medium px-1 mb-2">
              Koi driver chunein
            </p>
            <div className="flex gap-2 overflow-x-auto pb-1">
              {NEARBY_DRIVERS.map((driver) => (
                <button
                  key={driver.id}
                  onClick={() => handleDriverSelect(driver)}
                  className="flex-shrink-0 rounded-2xl px-3 py-2 text-left transition-all active:scale-95 hover:scale-[1.03]"
                  style={{
                    background: "rgba(255,255,255,0.07)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    minWidth: "130px",
                  }}
                >
                  <p className="text-white font-semibold text-xs">{driver.name}</p>
                  <p className="text-gray-400 text-[10px]">{driver.vehicle}</p>
                  <div className="flex items-center justify-between mt-1.5">
                    <span className="text-amber-300 font-bold text-xs">
                      ₹{driver.fare}
                    </span>
                    <span className="text-gray-500 text-[10px]">⏱ {driver.eta}m</span>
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
