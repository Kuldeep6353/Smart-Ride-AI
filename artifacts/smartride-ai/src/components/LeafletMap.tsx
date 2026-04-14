import { useEffect, useRef } from "react";
import type { Driver } from "@/lib/mockData";
import { USER_LOCATION } from "@/lib/mockData";

interface LeafletMapProps {
  drivers: Driver[];
  selectedDriverId: number | null;
  onDriverSelect: (driver: Driver) => void;
}

export function LeafletMap({ drivers, selectedDriverId, onDriverSelect }: LeafletMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<unknown>(null);
  const markersRef = useRef<unknown[]>([]);

  useEffect(() => {
    let L: typeof import("leaflet");

    const init = async () => {
      L = (await import("leaflet")).default;
      await import("leaflet/dist/leaflet.css");

      if (!mapRef.current || mapInstanceRef.current) return;

      const map = L.map(mapRef.current, {
        zoomControl: true,
        scrollWheelZoom: true,
      }).setView([USER_LOCATION.lat, USER_LOCATION.lng], 15);

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "© OpenStreetMap",
        maxZoom: 18,
      }).addTo(map);

      const userIcon = L.divIcon({
        html: `<div style="
          width: 16px; height: 16px;
          background: #3b82f6;
          border: 3px solid white;
          border-radius: 50%;
          box-shadow: 0 0 0 4px rgba(59,130,246,0.3), 0 2px 8px rgba(0,0,0,0.4);
        "></div>`,
        iconSize: [16, 16],
        iconAnchor: [8, 8],
        className: "",
      });

      L.marker([USER_LOCATION.lat, USER_LOCATION.lng], { icon: userIcon })
        .addTo(map)
        .bindPopup("<b>Aapki Location</b><br>Aap yahan hain")
        .openPopup();

      mapInstanceRef.current = map;

      drivers.forEach((driver) => {
        const color = selectedDriverId === driver.id ? "#f59e0b" : "#22c55e";
        const driverIcon = L.divIcon({
          html: `<div style="
            background: ${color};
            border: 2px solid white;
            border-radius: 50%;
            width: 28px;
            height: 28px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 14px;
            box-shadow: 0 2px 8px rgba(0,0,0,0.4);
            cursor: pointer;
          ">🚗</div>`,
          iconSize: [28, 28],
          iconAnchor: [14, 14],
          className: "",
        });

        const marker = L.marker([driver.lat, driver.lng], { icon: driverIcon })
          .addTo(map)
          .bindPopup(
            `<div style="font-family:sans-serif;min-width:140px">
              <b style="font-size:13px">${driver.name}</b><br/>
              <span style="color:#555;font-size:12px">${driver.vehicle}</span><br/>
              <div style="margin-top:6px;font-size:12px">
                <div>⏱ ETA: <b>${driver.eta} min</b></div>
                <div>📍 Doori: <b>${driver.distance} km</b></div>
                <div>💰 Kiraya: <b>₹${driver.fare}</b></div>
              </div>
            </div>`
          );

        marker.on("click", () => {
          onDriverSelect(driver);
        });

        markersRef.current.push(marker);
      });
    };

    init();

    return () => {
      if (mapInstanceRef.current) {
        (mapInstanceRef.current as { remove: () => void }).remove();
        mapInstanceRef.current = null;
        markersRef.current = [];
      }
    };
  }, []);

  useEffect(() => {
    if (!mapInstanceRef.current) return;

    const updateMarkers = async () => {
      const L = (await import("leaflet")).default;

      markersRef.current.forEach((marker, idx) => {
        const driver = drivers[idx];
        if (!driver) return;
        const color = selectedDriverId === driver.id ? "#f59e0b" : "#22c55e";
        const m = marker as { setIcon: (icon: unknown) => void };
        m.setIcon(
          L.divIcon({
            html: `<div style="
              background: ${color};
              border: 2px solid white;
              border-radius: 50%;
              width: 28px;
              height: 28px;
              display: flex;
              align-items: center;
              justify-content: center;
              font-size: 14px;
              box-shadow: 0 2px 8px rgba(0,0,0,0.4);
              cursor: pointer;
            ">🚗</div>`,
            iconSize: [28, 28],
            iconAnchor: [14, 14],
            className: "",
          })
        );
      });
    };
    updateMarkers();
  }, [selectedDriverId, drivers]);

  return (
    <div
      ref={mapRef}
      className="w-full h-full rounded-xl overflow-hidden"
      style={{ minHeight: "300px" }}
    />
  );
}
