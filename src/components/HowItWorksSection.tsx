import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Briefcase,
  Calendar,
  ChevronRight,
  MapPin,
  Plane,
} from 'lucide-react';

const STEPS = [
  {
    number: '1',
    title: 'Choose Your Destination',
    description:
      'Pick from 12 curated global cities, beaches, and mountain retreats — complete with weather windows, local culture, and interactive maps.',
    icon: MapPin,
    to: '/destinations',
    badgeClass:
      'bg-[#102747] text-white shadow-[0_0_0_6px_rgba(16,39,71,0.12),0_8px_18px_rgba(16,39,71,0.28)]',
    iconWrapClass: 'bg-[#EEF4FB] text-[#102747] border border-[#DCE7F5]',
  },
  {
    number: '2',
    title: 'Customize Your Journey',
    description:
      'Set your departure city, travel dates, budget range, and pace in our Smart Trip Planner to generate a tailored day-by-day route.',
    icon: Calendar,
    to: '/planner',
    badgeClass:
      'bg-[#102747] text-white shadow-[0_0_0_6px_rgba(16,39,71,0.12),0_8px_18px_rgba(16,39,71,0.28)]',
    iconWrapClass: 'bg-[#EEF4FB] text-[#102747] border border-[#DCE7F5]',
  },
  {
    number: '3',
    title: 'Pack and Explore',
    description:
      'Download your weather-smart packing checklist and offline itinerary, then submit your reservation request with one click.',
    icon: Briefcase,
    to: '/booking',
    badgeClass:
      'bg-[#FF7518] text-white shadow-[0_0_0_6px_rgba(255,117,24,0.2),0_8px_20px_rgba(255,117,24,0.42)]',
    iconWrapClass: 'bg-[#FFF3EA] text-[#FF7518] border border-[#FFE0C7]',
  },
] as const;

export function HowItWorksSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="steps"
      ref={sectionRef}
      className="relative py-20 md:py-28 overflow-hidden bg-gradient-to-br from-[#EAF2FB] via-[#F9FBFE] to-[#E8F1FA]"
    >
      {/* Scoped Lightweight CSS Keyframes */}
      <style>{`
        @keyframes wheelsFloatMap {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-7px); }
        }
        @keyframes wheelsFloatPinA {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-5px); }
        }
        @keyframes wheelsFloatPinB {
          0%, 100% { transform: translateY(-2px); }
          50% { transform: translateY(-8px); }
        }
        @keyframes wheelsDrawRoute {
          from { stroke-dashoffset: 320; }
          to { stroke-dashoffset: 0; }
        }
        @keyframes wheelsPlaneBob {
          0%, 100% { transform: translate(0px, 0px) rotate(-32deg); }
          50% { transform: translate(4px, -4px) rotate(-29deg); }
        }
        .wheels-map-float {
          animation: wheelsFloatMap 6.5s ease-in-out infinite;
        }
        .wheels-pin-a {
          animation: wheelsFloatPinA 4.2s ease-in-out infinite;
        }
        .wheels-pin-b {
          animation: wheelsFloatPinB 4.6s ease-in-out infinite;
        }
        .wheels-plane-bob {
          animation: wheelsPlaneBob 5s ease-in-out infinite;
        }
        .wheels-route-draw {
          stroke-dasharray: 320;
          stroke-dashoffset: 320;
        }
        .wheels-route-draw.is-drawn {
          animation: wheelsDrawRoute 1.6s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .wheels-compass-needle {
          transition: transform 0.75s cubic-bezier(0.22, 1, 0.36, 1);
          transform-origin: 410px 278px;
        }
        .wheels-compass-group:hover .wheels-compass-needle,
        .wheels-map-stage:hover .wheels-compass-needle {
          transform: rotate(38deg);
        }
        @media (prefers-reduced-motion: reduce) {
          .wheels-map-float,
          .wheels-pin-a,
          .wheels-pin-b,
          .wheels-plane-bob {
            animation: none !important;
          }
          .wheels-route-draw {
            stroke-dasharray: none;
            stroke-dashoffset: 0;
          }
        }
      `}</style>

      {/* Subtle World Map Continents Texture Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45 select-none"
      >
        <svg
          viewBox="0 0 1440 720"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full object-cover"
          preserveAspectRatio="xMidYMid slice"
        >
          {/* Faint Left-Side World Silhouettes */}
          <path
            d="M110 155 C140 132, 200 128, 232 152 C258 172, 245 208, 224 226 C202 245, 190 264, 184 290 C168 278, 152 252, 136 244 C112 232, 92 184, 110 155 Z"
            fill="#C9DDF2"
            fillOpacity="0.45"
          />
          <path
            d="M250 112 C286 92, 355 102, 382 135 C404 162, 378 202, 342 208 C306 214, 272 192, 254 166 C242 146, 238 124, 250 112 Z"
            fill="#C9DDF2"
            fillOpacity="0.38"
          />
          <path
            d="M210 315 C235 302, 275 322, 282 356 C288 390, 266 446, 240 468 C220 448, 208 408, 202 368 C196 340, 196 324, 210 315 Z"
            fill="#C9DDF2"
            fillOpacity="0.32"
          />
          {/* Faint Right-Side World Silhouettes */}
          <path
            d="M1040 165 C1095 140, 1190 148, 1236 184 C1272 212, 1285 262, 1255 294 C1218 334, 1152 325, 1104 300 C1058 276, 1005 190, 1040 165 Z"
            fill="#C9DDF2"
            fillOpacity="0.4"
          />
          <path
            d="M1265 340 C1298 326, 1345 342, 1358 378 C1368 408, 1338 438, 1300 434 C1268 430, 1246 398, 1252 368 C1254 354, 1258 345, 1265 340 Z"
            fill="#C9DDF2"
            fillOpacity="0.35"
          />
          {/* Soft White Atmospheric Clouds */}
          <ellipse cx="145" cy="310" rx="52" ry="18" fill="white" fillOpacity="0.72" />
          <ellipse cx="172" cy="304" rx="34" ry="15" fill="white" fillOpacity="0.82" />
        </svg>
      </div>

      {/* Curved Vibrant Orange Decorative Corner Ribbons */}
      <svg
        aria-hidden="true"
        viewBox="0 0 260 150"
        className="pointer-events-none absolute -top-2 -left-2 w-40 sm:w-56 md:w-64 text-[#FF7518]"
        fill="none"
      >
        <path
          d="M-10 92 C 74 88, 154 44, 212 -10"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M-10 74 C 66 70, 138 30, 188 -12"
          stroke="currentColor"
          strokeOpacity="0.3"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>

      <svg
        aria-hidden="true"
        viewBox="0 0 280 170"
        className="pointer-events-none absolute -bottom-2 -right-2 w-44 sm:w-60 md:w-72 text-[#FF7518]"
        fill="none"
      >
        <path
          d="M68 180 C 122 108, 198 62, 290 52"
          stroke="currentColor"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <path
          d="M112 182 C 160 124, 222 86, 292 78"
          stroke="currentColor"
          strokeOpacity="0.32"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* LEFT COLUMN (~42% width on Desktop = 5/12 cols): Premium 3D Folded Map + Pins + Route + Airplane + Gold/Navy Compass */}
        <div className="lg:col-span-5 flex items-center justify-center">
          <div className="wheels-map-stage wheels-map-float relative w-full max-w-[460px] md:max-w-[500px] lg:max-w-none select-none">
            <svg
              viewBox="0 0 540 420"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-auto drop-shadow-[0_26px_42px_rgba(16,39,71,0.16)] overflow-visible"
              role="img"
              aria-label="3D folded travel map with navy and orange location pins, animated orange route, airplane flight arc, and golden navy compass"
            >
              <defs>
                {/* Folded Map Panel Shading */}
                <linearGradient id="mapPaperLight" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="100%" stopColor="#E6EEF7" />
                </linearGradient>
                <linearGradient id="mapPaperFold" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#DCE7F3" />
                  <stop offset="100%" stopColor="#F5F9FE" />
                </linearGradient>
                <linearGradient id="mapWater" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#E6F1FC" />
                  <stop offset="100%" stopColor="#D4E5F7" />
                </linearGradient>
                <linearGradient id="mapThickness" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#94A9C2" />
                  <stop offset="45%" stopColor="#C5D5E6" />
                  <stop offset="100%" stopColor="#B0C3D8" />
                </linearGradient>
                <linearGradient id="orangeWarmGlow" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#FF7518" stopOpacity="0.65" />
                  <stop offset="50%" stopColor="#FFB067" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#FF7518" stopOpacity="0.1" />
                </linearGradient>
                {/* Gold Compass Bezel */}
                <linearGradient id="goldBezel" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#FFF0B8" />
                  <stop offset="30%" stopColor="#E5B74B" />
                  <stop offset="68%" stopColor="#B88322" />
                  <stop offset="100%" stopColor="#F6D57A" />
                </linearGradient>
                <linearGradient id="goldBezelRim" x1="0" y1="1" x2="1" y2="0">
                  <stop offset="0%" stopColor="#8E6113" />
                  <stop offset="50%" stopColor="#D8A73B" />
                  <stop offset="100%" stopColor="#FBE39C" />
                </linearGradient>
                {/* Dark Navy Dial */}
                <radialGradient id="navyDial" cx="45%" cy="38%" r="65%">
                  <stop offset="0%" stopColor="#1B3A63" />
                  <stop offset="100%" stopColor="#0C1E38" />
                </radialGradient>
                {/* 3D Pins */}
                <linearGradient id="pinNavy" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#264C7D" />
                  <stop offset="55%" stopColor="#102747" />
                  <stop offset="100%" stopColor="#08162B" />
                </linearGradient>
                <linearGradient id="pinOrange" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#FFA259" />
                  <stop offset="55%" stopColor="#FF7518" />
                  <stop offset="100%" stopColor="#CC4D00" />
                </linearGradient>
                <filter id="softGlowOrange" x="-30%" y="-30%" width="160%" height="160%">
                  <feGaussianBlur stdDeviation="5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Soft Ambient Ground Shadow under Map */}
              <ellipse
                cx="260"
                cy="355"
                rx="200"
                ry="34"
                fill="#102747"
                fillOpacity="0.11"
              />

              {/* Subtle Golden Rim Glow beneath Front-Left Map Edge */}
              <path
                d="M36 270 L172 346 L252 308 L172 342 Z"
                stroke="url(#orangeWarmGlow)"
                strokeWidth="7"
                strokeLinecap="round"
                opacity="0.7"
              />

              {/* Dotted Airplane Arc above Map */}
              <path
                d="M128 198 C 122 115, 196 58, 286 48"
                stroke="#85A1BE"
                strokeWidth="2"
                strokeDasharray="5 6"
                strokeLinecap="round"
              />

              {/* Small Floating Airplane Silhouette */}
              <g className="wheels-plane-bob" style={{ transformOrigin: '296px 46px' }}>
                <path
                  d="M284 46 L296 42 L302 33 L306 33 L303 42 L313 43 L316 39 L319 39 L317 45 L319 51 L316 51 L313 47 L303 48 L306 57 L302 57 L296 48 L284 46 Z"
                  fill="#1E416B"
                />
              </g>

              {/* 3D UNFOLDED FOLDED MAP (3-Panel Accordion with Beveled Thickness) */}
              {/* Map 3D Extruded Bottom Rim */}
              <path
                d="M32 256 L176 340 L278 294 L406 334 L496 244 L496 254 L406 345 L278 305 L176 351 L32 267 Z"
                fill="url(#mapThickness)"
              />

              {/* Panel 1 (Left) */}
              <polygon
                points="32,256 176,340 248,186 116,120"
                fill="url(#mapPaperLight)"
                stroke="#FFFFFF"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              {/* Panel 2 (Center Folded Ridge) */}
              <polygon
                points="176,340 278,294 342,146 248,186"
                fill="url(#mapPaperFold)"
                stroke="#FFFFFF"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              {/* Panel 3 (Right) */}
              <polygon
                points="278,294 406,334 496,244 342,146"
                fill="url(#mapPaperLight)"
                stroke="#FFFFFF"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />

              {/* Map Geographical Water & Continents Inside Paper Margins */}
              <g opacity="0.9">
                {/* Panel 1 Map Graphic */}
                <polygon
                  points="50,248 168,318 230,192 122,136"
                  fill="url(#mapWater)"
                />
                <path
                  d="M78 230 C95 202, 134 188, 162 204 C185 218, 174 260, 150 274 C122 288, 68 258, 78 230 Z"
                  fill="#B7CDE4"
                />
                <path
                  d="M142 162 C164 152, 198 160, 206 178 C210 192, 186 202, 165 196 C144 190, 132 170, 142 162 Z"
                  fill="#C4D7EA"
                />

                {/* Panel 2 Map Graphic */}
                <polygon
                  points="184,322 270,282 328,158 248,194"
                  fill="url(#mapWater)"
                />
                <path
                  d="M210 264 C228 238, 258 228, 274 242 C288 256, 266 286, 236 292 C214 296, 198 280, 210 264 Z"
                  fill="#AEBFD6"
                />

                {/* Panel 3 Map Graphic */}
                <polygon
                  points="286,284 398,318 476,242 346,160"
                  fill="url(#mapWater)"
                />
                <path
                  d="M322 246 C348 214, 405 208, 434 234 C454 252, 422 284, 382 286 C346 288, 306 268, 322 246 Z"
                  fill="#B9CFE5"
                />
              </g>

              {/* Fold Crease Shadows */}
              <line
                x1="176"
                y1="340"
                x2="248"
                y2="186"
                stroke="#9CB2CA"
                strokeOpacity="0.45"
                strokeWidth="2"
              />
              <line
                x1="278"
                y1="294"
                x2="342"
                y2="146"
                stroke="#FFFFFF"
                strokeOpacity="0.85"
                strokeWidth="2.5"
              />

              {/* Animated Orange Curved Travel Route Connecting Pins */}
              <path
                d="M128 244 C 188 254, 224 202, 262 192 C 304 180, 344 206, 382 212"
                stroke="#FF7518"
                strokeOpacity="0.18"
                strokeWidth="7"
                strokeLinecap="round"
              />
              <path
                d="M128 244 C 188 254, 224 202, 262 192 C 304 180, 344 206, 382 212"
                stroke="#FF7518"
                strokeWidth="4.5"
                strokeLinecap="round"
                filter="url(#softGlowOrange)"
                className={`wheels-route-draw ${inView ? 'is-drawn' : ''}`}
              />

              {/* Pin Ground Contact Rings */}
              <ellipse cx="128" cy="244" rx="11" ry="5" fill="#102747" fillOpacity="0.25" />
              <ellipse cx="382" cy="212" rx="11" ry="5" fill="#FF7518" fillOpacity="0.28" />

              {/* 3D Location Pin 1 — Navy Blue */}
              <g className="wheels-pin-a">
                <path
                  d="M128 242 C128 242, 108 216, 108 201 C108 189.9 116.9 181, 128 181 C139.1 181, 148 189.9, 148 201 C148 216, 128 242, 128 242 Z"
                  fill="url(#pinNavy)"
                />
                <circle cx="128" cy="200" r="8" fill="#F0F6FC" />
                <circle cx="122" cy="192" r="3" fill="#FFFFFF" fillOpacity="0.4" />
              </g>

              {/* 3D Location Pin 2 — Vibrant Orange */}
              <g className="wheels-pin-b">
                <path
                  d="M382 210 C382 210, 364 186, 364 172 C364 162, 372 154, 382 154 C392 154, 400 162, 400 172 C400 186, 382 210, 382 210 Z"
                  fill="url(#pinOrange)"
                />
                <circle cx="382" cy="171" r="7" fill="#FFF7F0" />
                <circle cx="376" cy="164" r="2.8" fill="#FFFFFF" fillOpacity="0.48" />
              </g>

              {/* 3D MACHINED GOLDEN COMPASS WITH DARK NAVY DIAL */}
              <g className="wheels-compass-group cursor-pointer">
                {/* Compass Shadow on Map */}
                <ellipse
                  cx="412"
                  cy="290"
                  rx="76"
                  ry="68"
                  fill="#0B1B33"
                  fillOpacity="0.22"
                />

                {/* 3D Gold Side Cylinder Depth */}
                <ellipse cx="410" cy="287" rx="74" ry="70" fill="url(#goldBezelRim)" />
                {/* Outer Gold Bezel Face */}
                <circle cx="410" cy="278" r="73" fill="url(#goldBezel)" />
                {/* Inner Stepped Bezel */}
                <circle
                  cx="410"
                  cy="278"
                  r="63"
                  fill="none"
                  stroke="#9C6F1E"
                  strokeWidth="2"
                />

                {/* Dark Navy Compass Dial */}
                <circle cx="410" cy="278" r="59" fill="url(#navyDial)" />

                {/* Subtle Degree Ring & Cardinal Points */}
                <circle
                  cx="410"
                  cy="278"
                  r="52"
                  stroke="#E5B74B"
                  strokeOpacity="0.35"
                  strokeWidth="1.2"
                  strokeDasharray="2 5"
                />
                <text
                  x="410"
                  y="241"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="16"
                  fontWeight="800"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  N
                </text>
                <text
                  x="410"
                  y="326"
                  textAnchor="middle"
                  fill="#E2E8F0"
                  fontSize="15"
                  fontWeight="700"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  S
                </text>
                <text
                  x="452"
                  y="283"
                  textAnchor="middle"
                  fill="#E2E8F0"
                  fontSize="15"
                  fontWeight="700"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  E
                </text>
                <text
                  x="368"
                  y="283"
                  textAnchor="middle"
                  fill="#E2E8F0"
                  fontSize="15"
                  fontWeight="700"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  W
                </text>

                {/* Rotating Needle (Gentle rotation on hover) */}
                <g className="wheels-compass-needle" transform="rotate(14 410 278)">
                  {/* North Orange Tip */}
                  <polygon points="410,238 418,278 402,278" fill="#FF7518" />
                  {/* South Silver Tip */}
                  <polygon points="410,318 418,278 402,278" fill="#E2E8F0" />
                  {/* Center Brass Pin */}
                  <circle cx="410" cy="278" r="6" fill="url(#goldBezel)" />
                  <circle cx="410" cy="278" r="2.5" fill="#102747" />
                </g>

                {/* Crystal Glass Glare Arc */}
                <path
                  d="M366 254 A 52 52 0 0 1 446 244 A 60 60 0 0 0 366 254 Z"
                  fill="#FFFFFF"
                  fillOpacity="0.16"
                />
              </g>
            </svg>
          </div>
        </div>

        {/* RIGHT COLUMN (~58% width on Desktop = 7/12 cols): Header + 3-Step Glass Timeline + Primary CTA */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-stretch">
          {/* Header Block */}
          <div className="text-center max-w-xl mx-auto">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FFEFE3] border border-[#FFDCC2] text-[#CC5708] text-[11px] font-bold uppercase tracking-[0.12em] shadow-xs">
              <Plane className="w-3.5 h-3.5 text-[#FF7518]" />
              Effortless Process
            </span>

            <h2 className="mt-4 text-4xl sm:text-5xl font-extrabold text-[#102747] leading-[1.05] tracking-tight">
              Three steps
              <span className="block relative mt-1 font-serif italic font-semibold text-[#FF7518]">
                to wheels up.
                <svg
                  aria-hidden="true"
                  viewBox="0 0 220 14"
                  className="mx-auto mt-1 w-44 sm:w-52 h-3 text-[#FF7518]/45"
                  fill="none"
                >
                  <path
                    d="M6 10 Q 110 2, 214 8"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>

            <p className="mt-2.5 text-slate-600 text-sm sm:text-base font-medium">
              Plan. Customize. Explore — in just a few clicks.
            </p>
          </div>

          {/* Three-Step Vertical Timeline & Glass Cards */}
          <div className="relative mt-8 w-full space-y-4">
            {/* Thin Vertical Timeline Spine connecting badges */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute left-[21px] top-9 bottom-9 w-[2px] bg-gradient-to-b from-[#102747]/25 via-[#7FA4C8]/45 to-[#FF7518]/50"
            />
            {/* Subtle Glowing Timeline Dots between steps */}
            <span
              aria-hidden="true"
              className="hidden sm:block absolute left-[17px] top-[32.5%] w-2.5 h-2.5 rounded-full bg-[#92B5D8] ring-4 ring-white/80 shadow-[0_0_10px_rgba(146,181,216,0.9)]"
            />
            <span
              aria-hidden="true"
              className="hidden sm:block absolute left-[17px] top-[66%] w-2.5 h-2.5 rounded-full bg-[#FF9D57] ring-4 ring-white/80 shadow-[0_0_12px_rgba(255,117,24,0.8)]"
            />

            {STEPS.map((step, index) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  style={{
                    transitionDelay: `${index * 130}ms`,
                  }}
                  className={`relative flex items-center gap-3.5 sm:gap-5 transition-all duration-700 ease-out ${
                    inView
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-5'
                  }`}
                >
                  {/* Numbered Circular Timeline Badge */}
                  <span
                    className={`relative z-10 w-11 h-11 shrink-0 rounded-full font-extrabold text-sm sm:text-base flex items-center justify-center transition-transform duration-300 ${step.badgeClass}`}
                  >
                    {step.number}
                  </span>

                  {/* Frosted Glass Horizontal Step Card */}
                  <Link
                    to={step.to}
                    className="group flex-1 flex items-center gap-4 sm:gap-5 p-4 sm:px-6 sm:py-5 rounded-[24px] bg-white/78 backdrop-blur-xl border border-white shadow-[0_14px_34px_-12px_rgba(16,39,71,0.12),inset_0_1px_0_rgba(255,255,255,0.9)] hover:bg-white/95 hover:-translate-y-0.5 hover:border-[#FF7518]/35 hover:shadow-[0_20px_42px_-12px_rgba(16,39,71,0.18)] transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7518]"
                  >
                    {/* Step Icon */}
                    <span
                      className={`w-12 h-12 shrink-0 rounded-2xl flex items-center justify-center transition-transform duration-300 group-hover:scale-105 ${step.iconWrapClass}`}
                    >
                      <Icon className="w-5 h-5" />
                    </span>

                    {/* Title & Description */}
                    <div className="min-w-0 flex-1">
                      <h3 className="font-bold text-base sm:text-[17px] text-[#102747] group-hover:text-[#FF7518] transition-colors">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-slate-600 text-xs sm:text-[13px] leading-relaxed">
                        {step.description}
                      </p>
                    </div>

                    {/* Subtle Right-Facing Chevron */}
                    <ChevronRight className="w-5 h-5 shrink-0 text-slate-400 group-hover:text-[#FF7518] group-hover:translate-x-1 transition-all" />
                  </Link>
                </div>
              );
            })}
          </div>

          {/* Primary Pill CTA Button */}
          <div className="mt-8 w-full flex justify-center">
            <Link
              to="/planner"
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#102747] hover:bg-[#17355E] active:scale-[0.98] text-white text-sm font-bold tracking-wide shadow-[0_14px_30px_-6px_rgba(16,39,71,0.45),0_10px_22px_-4px_rgba(255,117,24,0.42)] hover:shadow-[0_18px_36px_-6px_rgba(16,39,71,0.55),0_12px_28px_-2px_rgba(255,117,24,0.58)] transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7518]"
            >
              <span>Launch Smart Trip Planner</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
