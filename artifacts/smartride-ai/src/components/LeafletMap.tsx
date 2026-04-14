import { useEffect, useRef } from "react";
import type { Driver } from "@/lib/mockData";
import { USER_LOCATION } from "@/lib/mockData";

interface CustomerMapProps {
  mode: "customer";
  drivers: Driver[];
  selectedDriverId: number | null;
  onDriverSelect: (driver: Driver) => void;
}

interface DriverMapProps {
  mode: "driver";
  driverLat: number;
  driverLng: number;
  pickupLat: number;
  pickupLng: number;
  pickupName: string;
  dropLat: number;
  dropLng: number;
  dropName: string;
}

type LeafletMapProps = CustomerMapProps | DriverMapProps;

export function LeafletMap(props: LeafletMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<unknown>(null);
  const markersRef = useRef<unknown[]>([]);

  useEffect(() => {
    const init = async () => {
      const L = (await import("leaflet")).default;
      await import("leaflet/dist/leaflet.css");

      if (!mapRef.current || mapInstanceRef.current) return;

      const centerLat =
        props.mode === "customer" ? USER_LOCATION.lat : props.driverLat;
      const centerLng =
        props.mode === "customer" ? USER_LOCATION.lng : props.driverLng;

      const map = L.map(mapRef.current, {
        zoomControl: false,
        scrollWheelZoom: true,
        attributionControl: false,
      }).setView([centerLat, centerLng], props.mode === "driver" ? 13 : 15);

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 18,
        attribution: "© OpenStreetMap",
      }).addTo(map);

      L.control.attribution({ prefix: false, position: "bottomleft" }).addTo(map);
      L.control.zoom({ position: "bottomright" }).addTo(map);

      if (props.mode === "customer") {
        const userIcon = L.divIcon({
          html: `<div style="position:relative;width:20px;height:20px">
            <div style="position:absolute;inset:0;background:rgba(59,130,246,0.25);border-radius:50%;animation:pulse 2s infinite"></div>
            <div style="position:absolute;inset:4px;background:#3b82f6;border:2.5px solid white;border-radius:50%;box-shadow:0 2px 8px rgba(0,0,0,0.4)"></div>
          </div>`,
          iconSize: [20, 20],
          iconAnchor: [10, 10],
          className: "",
        });

        L.marker([USER_LOCATION.lat, USER_LOCATION.lng], { icon: userIcon })
          .addTo(map)
          .bindPopup("<b>Aapki Location</b><br><small>Aap yahan hain</small>");

        props.drivers.forEach((driver) => {
          const isSelected = props.selectedDriverId === driver.id;
          const color = isSelected ? "#f59e0b" : "#22c55e";
          const size = isSelected ? 36 : 30;

          const driverIcon = L.divIcon({
            html: `<div style="
              background: ${color};
              border: 2.5px solid white;
              border-radius: 50%;
              width: ${size}px;
              height: ${size}px;
              display: flex;
              align-items: center;
              justify-content: center;
              font-size: ${isSelected ? 18 : 14}px;
              box-shadow: 0 4px 12px rgba(0,0,0,0.5);
              cursor: pointer;
              transition: all 0.2s;
            ">🚗</div>`,
            iconSize: [size, size],
            iconAnchor: [size / 2, size / 2],
            className: "",
          });

          const marker = L.marker([driver.lat, driver.lng], { icon: driverIcon })
            .addTo(map)
            .bindPopup(
              `<div style="font-family:sans-serif;min-width:150px;padding:2px">
                <b style="font-size:13px">${driver.name}</b>
                <div style="color:#666;font-size:11px;margin-top:1px">${driver.vehicle} · ⭐ ${driver.rating}</div>
                <div style="margin-top:8px;display:grid;grid-template-columns:1fr 1fr 1fr;gap:4px;text-align:center">
                  <div style="background:#f0fdf4;border-radius:6px;padding:4px">
                    <div style="font-weight:bold;color:#16a34a;font-size:13px">₹${driver.fare}</div>
                    <div style="font-size:10px;color:#666">Kiraya</div>
                  </div>
                  <div style="background:#eff6ff;border-radius:6px;padding:4px">
                    <div style="font-weight:bold;color:#2563eb;font-size:13px">${driver.eta}m</div>
                    <div style="font-size:10px;color:#666">ETA</div>
                  </div>
                  <div style="background:#fafafa;border-radius:6px;padding:4px">
                    <div style="font-weight:bold;color:#374151;font-size:13px">${driver.distance}km</div>
                    <div style="font-size:10px;color:#666">Doori</div>
                  </div>
                </div>
              </div>`
            );

          marker.on("click", () => {
            if (props.mode === "customer") props.onDriverSelect(driver);
          });

          markersRef.current.push(marker);
        });
      } else {
        const driverIcon = L.divIcon({
          html: `<div style="position:relative;width:24px;height:24px">
            <div style="position:absolute;inset:0;background:rgba(59,130,246,0.3);border-radius:50%;animation:pulse 2s infinite"></div>
            <div style="position:absolute;inset:4px;background:#3b82f6;border:2.5px solid white;border-radius:50%;box-shadow:0 2px 8px rgba(0,0,0,0.4);display:flex;align-items:center;justify-content:center;font-size:7px">🚗</div>
          </div>`,
          iconSize: [24, 24],
          iconAnchor: [12, 12],
          className: "",
        });

        const pickupIcon = L.divIcon({
          html: `<div style="display:flex;flex-direction:column;align-items:center">
            <div style="background:#22c55e;color:white;font-size:10px;font-weight:bold;padding:3px 7px;border-radius:8px;border:2px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.4);white-space:nowrap">📍 Pickup</div>
            <div style="width:2px;height:6px;background:#22c55e;margin:0 auto"></div>
          </div>`,
          iconSize: [70, 30],
          iconAnchor: [35, 30],
          className: "",
        });

        const dropIcon = L.divIcon({
          html: `<div style="display:flex;flex-direction:column;align-items:center">
            <div style="background:#ef4444;color:white;font-size:10px;font-weight:bold;padding:3px 7px;border-radius:8px;border:2px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.4);white-space:nowrap">🏁 Drop</div>
            <div style="width:2px;height:6px;background:#ef4444;margin:0 auto"></div>
          </div>`,
          iconSize: [60, 30],
          iconAnchor: [30, 30],
          className: "",
        });

        L.marker([props.driverLat, props.driverLng], { icon: driverIcon })
          .addTo(map)
          .bindPopup("<b>Aapki Location</b><br>Aap yahan hain");

        L.marker([props.pickupLat, props.pickupLng], { icon: pickupIcon })
          .addTo(map)
          .bindPopup(`<b>Pickup:</b> ${props.pickupName}`);

        L.marker([props.dropLat, props.dropLng], { icon: dropIcon })
          .addTo(map)
          .bindPopup(`<b>Drop:</b> ${props.dropName}`);

        L.polyline(
          [
            [props.pickupLat, props.pickupLng],
            [props.dropLat, props.dropLng],
          ],
          {
            color: "#6366f1",
            weight: 3,
            opacity: 0.7,
            dashArray: "8, 6",
          }
        ).addTo(map);

        const bounds = L.latLngBounds([
          [props.pickupLat, props.pickupLng],
          [props.dropLat, props.dropLng],
          [props.driverLat, props.driverLng],
        ]);
        map.fitBounds(bounds, { padding: [60, 60] });
      }

      mapInstanceRef.current = map;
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
    if (!mapInstanceRef.current || props.mode !== "customer") return;

    const updateMarkers = async () => {
      const L = (await import("leaflet")).default;

      markersRef.current.forEach((marker, idx) => {
        const driver = props.drivers[idx];
        if (!driver) return;
        const isSelected = props.selectedDriverId === driver.id;
        const color = isSelected ? "#f59e0b" : "#22c55e";
        const size = isSelected ? 36 : 30;
        const m = marker as { setIcon: (icon: unknown) => void };
        m.setIcon(
          L.divIcon({
            html: `<div style="
              background: ${color};
              border: 2.5px solid white;
              border-radius: 50%;
              width: ${size}px;
              height: ${size}px;
              display: flex;
              align-items: center;
              justify-content: center;
              font-size: ${isSelected ? 18 : 14}px;
              box-shadow: 0 4px 12px rgba(0,0,0,0.5);
              cursor: pointer;
            ">🚗</div>`,
            iconSize: [size, size],
            iconAnchor: [size / 2, size / 2],
            className: "",
          })
        );
      });
    };
    updateMarkers();
  }, [props.mode === "customer" ? props.selectedDriverId : null]);

  return (
    <div
      ref={mapRef}
      className="w-full h-full"
      style={{ minHeight: "100px" }}
    />
  );
}
