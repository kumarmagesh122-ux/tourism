import { useEffect, useRef } from 'react';
import L from 'leaflet';
import type { Attraction } from '../types/travel';

interface DestinationMapProps {
  center: [number, number];
  destinationName: string;
  attractions: Attraction[];
}

export function DestinationMap({
  center,
  destinationName,
  attractions,
}: DestinationMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    if (mapRef.current) {
      mapRef.current.remove();
      mapRef.current = null;
    }

    const map = L.map(el, {
      center,
      zoom: 11,
      scrollWheelZoom: false,
    });
    mapRef.current = map;

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 18,
    }).addTo(map);

    const bounds = L.latLngBounds([]);

    attractions.forEach((attr, idx) => {
      const markerIcon = L.divIcon({
        className: 'whereto-map-pin',
        html: `<div style="width:28px;height:28px;border-radius:9999px;background:#FF6B2B;color:#fff;font-weight:800;font-size:12px;display:flex;align-items:center;justify-content:center;border:2px solid #fff;box-shadow:0 4px 10px rgba(0,0,0,0.3);">${
          idx + 1
        }</div>`,
        iconSize: [28, 28],
        iconAnchor: [14, 14],
      });

      const marker = L.marker([attr.lat, attr.lng], { icon: markerIcon }).addTo(map);
      marker.bindPopup(
        `<div style="font-family:'Plus Jakarta Sans',sans-serif;min-width:170px;">
          <p style="font-size:10px;text-transform:uppercase;letter-spacing:0.06em;color:#FF6B2B;font-weight:700;margin:0 0 2px;">${attr.category}</p>
          <p style="font-size:13px;font-weight:800;color:#0F172A;margin:0 0 4px;">${attr.name}</p>
          <p style="font-size:11px;color:#475569;margin:0;line-height:1.4;">${attr.description}</p>
        </div>`
      );
      bounds.extend([attr.lat, attr.lng]);
    });

    if (attractions.length > 1) {
      map.fitBounds(bounds, { padding: [45, 45], maxZoom: 12 });
    }

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, [center, destinationName, attractions]);

  return (
    <div className="relative rounded-3xl overflow-hidden border border-slate-200 shadow-lg bg-slate-100">
      <div
        ref={containerRef}
        aria-label={`Interactive attraction map for ${destinationName}`}
        className="w-full h-[380px] sm:h-[430px]"
      />
    </div>
  );
}
