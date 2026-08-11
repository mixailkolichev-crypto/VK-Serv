"use client";

import React, { useRef } from "react";
import { motion } from "motion/react";

interface CityPoint {
  lat: number;
  lng: number;
  label?: string;
}

interface MapProps {
  dots?: Array<{
    start: CityPoint;
    end: CityPoint;
  }>;
  lineColor?: string;
}

export default function KazakhstanMap({
  dots = [
    {
      start: { lat: 43.222, lng: 76.851, label: "Алматы" },
      end: { lat: 51.169, lng: 71.449, label: "Астана" },
    },
    {
      start: { lat: 42.341, lng: 69.59, label: "Шымкент" },
      end: { lat: 51.169, lng: 71.449, label: "Астана" },
    },
    {
      start: { lat: 47.116, lng: 51.916, label: "Атырау" },
      end: { lat: 43.222, lng: 76.851, label: "Алматы" },
    },
    {
      start: { lat: 43.648, lng: 51.172, label: "Актау" },
      end: { lat: 51.169, lng: 71.449, label: "Астана" },
    },
    {
      start: { lat: 49.95, lng: 82.61, label: "Усть-Каменогорск" },
      end: { lat: 51.169, lng: 71.449, label: "Астана" },
    },
    {
      start: { lat: 50.283, lng: 57.207, label: "Актобе" },
      end: { lat: 51.169, lng: 71.449, label: "Астана" },
    },
  ],
  lineColor = "#059669", // Emerald color matching overall theme
}: MapProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  // Проекция координат (широта/долгота) строго на границы Казахстана
  // Долгота: 46.0° E - 87.5° E | Широта: 40.5° N - 55.8° N
  const projectPoint = (lat: number, lng: number) => {
    const minLng = 46.0;
    const maxLng = 87.5;
    const minLat = 40.5;
    const maxLat = 55.8;

    const x = ((lng - minLng) / (maxLng - minLng)) * 740 + 30;
    const y = ((maxLat - lat) / (maxLat - minLat)) * 340 + 30;
    return { x, y };
  };

  const createCurvedPath = (
    start: { x: number; y: number },
    end: { x: number; y: number }
  ) => {
    const midX = (start.x + end.x) / 2;
    const midY = Math.min(start.y, end.y) - 30;
    return `M ${start.x} ${start.y} Q ${midX} ${midY} ${end.x} ${end.y}`;
  };

  // Detailed geographically accurate Kazakhstan boundary points (Lat/Lng)
  const kzOutlinePoints = [
    // North-West (West Kazakhstan & Volga border)
    { lng: 46.5, lat: 48.5 },
    { lng: 46.8, lat: 50.0 },
    { lng: 48.2, lat: 50.8 },
    { lng: 50.2, lat: 51.8 },
    { lng: 52.5, lat: 51.0 },
    { lng: 54.0, lat: 52.2 },
    // Kostanay North
    { lng: 56.5, lat: 53.8 },
    { lng: 59.8, lat: 54.6 },
    { lng: 61.5, lat: 54.2 },
    // North Kazakhstan Region (Petropavl tip)
    { lng: 64.0, lat: 54.8 },
    { lng: 67.0, lat: 55.4 },
    { lng: 69.5, lat: 55.3 },
    { lng: 72.0, lat: 54.4 },
    // Pavlodar & Irtysh River area
    { lng: 74.8, lat: 54.2 },
    { lng: 77.5, lat: 53.8 },
    { lng: 79.2, lat: 52.8 },
    { lng: 80.5, lat: 51.5 },
    // East Kazakhstan / Altai Mountains
    { lng: 82.8, lat: 50.8 },
    { lng: 85.0, lat: 50.2 },
    { lng: 87.3, lat: 49.2 }, // Easternmost point
    { lng: 86.5, lat: 48.0 },
    { lng: 84.8, lat: 47.0 },
    { lng: 82.5, lat: 46.8 },
    // Dzungarian Gate & Alakol
    { lng: 82.2, lat: 45.2 },
    { lng: 80.5, lat: 44.8 },
    { lng: 80.2, lat: 43.8 },
    // Tian Shan & Khan Tengri (South-East tip)
    { lng: 80.2, lat: 42.6 },
    { lng: 78.5, lat: 42.7 },
    { lng: 77.0, lat: 43.0 }, // Chuy Valley / Korday
    { lng: 75.2, lat: 42.8 },
    { lng: 73.5, lat: 43.1 },
    { lng: 71.5, lat: 42.5 }, // Taraz / Talas
    { lng: 69.8, lat: 41.8 },
    { lng: 68.6, lat: 41.2 }, // Tashkent border area (Southmost)
    { lng: 67.5, lat: 41.5 },
    { lng: 65.8, lat: 42.0 },
    // Kyzylkum & Aral Sea Area
    { lng: 63.0, lat: 41.8 },
    { lng: 60.5, lat: 42.2 },
    { lng: 58.5, lat: 43.0 },
    { lng: 56.2, lat: 41.5 },
    // Mangystau & Ustyurt Plateau
    { lng: 54.0, lat: 42.2 },
    { lng: 52.8, lat: 42.8 },
    // Caspian Sea Coast
    { lng: 51.2, lat: 43.2 }, // Aktau / Mangyshlak peninsula
    { lng: 50.3, lat: 44.5 },
    { lng: 51.8, lat: 45.8 },
    { lng: 53.2, lat: 46.8 }, // Dead Kultuk / Atyrau
    { lng: 51.5, lat: 47.0 },
    { lng: 49.5, lat: 46.6 },
    { lng: 48.0, lat: 47.5 },
    { lng: 46.5, lat: 48.5 }, // Closing the loop
  ];

  const outlineSvgD = kzOutlinePoints.reduce((acc, pt, idx) => {
    const projected = projectPoint(pt.lat, pt.lng);
    return `${acc} ${idx === 0 ? "M" : "L"} ${projected.x} ${projected.y}`;
  }, "");

  return (
    <div className="w-full aspect-[2/1] bg-slate-900/90 rounded-2xl relative font-sans overflow-hidden flex items-center justify-center border border-slate-800 shadow-2xl p-2">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:24px_24px] opacity-40" />

      {/* Map Substrate & Animation */}
      <svg
        ref={svgRef}
        viewBox="0 0 800 400"
        className="w-full h-full absolute inset-0 pointer-events-none select-none z-10"
      >
        <defs>
          <linearGradient id="path-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0" />
            <stop offset="20%" stopColor={lineColor} stopOpacity="1" />
            <stop offset="80%" stopColor={lineColor} stopOpacity="1" />
            <stop offset="100%" stopColor="#34d399" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="kz-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#059669" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#059669" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Kazakhstan Map Silhouette Fill & Stroke */}
        <path
          d={outlineSvgD}
          fill="url(#kz-glow)"
          stroke="#059669"
          strokeWidth="1.5"
          strokeDasharray="4 4"
          className="opacity-70"
        />

        {/* Animated Curved Paths between cities */}
        {dots.map((dot, i) => {
          const startPoint = projectPoint(dot.start.lat, dot.start.lng);
          const endPoint = projectPoint(dot.end.lat, dot.end.lng);
          return (
            <g key={`path-group-${i}`}>
              <motion.path
                d={createCurvedPath(startPoint, endPoint)}
                fill="none"
                stroke="url(#path-gradient)"
                strokeWidth="2"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{
                  duration: 2,
                  delay: 0.3 * i,
                  ease: "easeInOut",
                  repeat: Infinity,
                  repeatType: "loop",
                  repeatDelay: 1,
                }}
              />
            </g>
          );
        })}

        {/* Pulsing City Markers & Labels */}
        {dots.map((dot, i) => {
          const start = projectPoint(dot.start.lat, dot.start.lng);
          const end = projectPoint(dot.end.lat, dot.end.lng);

          return (
            <g key={`points-group-${i}`}>
              {/* Start Point */}
              <g key={`start-${i}`}>
                <circle cx={start.x} cy={start.y} r="4" fill={lineColor} />
                <circle cx={start.x} cy={start.y} r="4" fill={lineColor} opacity="0.6">
                  <animate
                    attributeName="r"
                    from="4"
                    to="16"
                    dur="1.8s"
                    begin={`${i * 0.2}s`}
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    from="0.8"
                    to="0"
                    dur="1.8s"
                    begin={`${i * 0.2}s`}
                    repeatCount="indefinite"
                  />
                </circle>
                {dot.start.label && (
                  <text
                    x={start.x}
                    y={start.y + 14}
                    fill="#94a3b8"
                    fontSize="11"
                    fontWeight="700"
                    textAnchor="middle"
                    className="select-none"
                  >
                    {dot.start.label}
                  </text>
                )}
              </g>

              {/* End Point */}
              <g key={`end-${i}`}>
                <circle cx={end.x} cy={end.y} r="5" fill="#34d399" />
                <circle cx={end.x} cy={end.y} r="5" fill="#34d399" opacity="0.8">
                  <animate
                    attributeName="r"
                    from="5"
                    to="18"
                    dur="1.8s"
                    begin={`${i * 0.2 + 0.5}s`}
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    from="0.9"
                    to="0"
                    dur="1.8s"
                    begin={`${i * 0.2 + 0.5}s`}
                    repeatCount="indefinite"
                  />
                </circle>
                {dot.end.label && (
                  <text
                    x={end.x}
                    y={end.y - 10}
                    fill="#34d399"
                    fontSize="12"
                    fontWeight="800"
                    textAnchor="middle"
                    className="select-none"
                  >
                    {dot.end.label}
                  </text>
                )}
              </g>
            </g>
          );
        })}
      </svg>

      {/* Map Overlay Header Badge */}
      <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-emerald-500/30 text-emerald-400 text-[11px] font-bold flex items-center gap-2 z-20">
        <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
        <span>Охват по всему Казахстану и ЕАЭС</span>
      </div>
    </div>
  );
}
