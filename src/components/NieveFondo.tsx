import type { CSSProperties } from "react";

interface Copo {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  drift: string;
  rotate: string;
  opacity: number;
  soloEscritorio?: boolean;
}

const COPOS: Copo[] = [
  { id: 1, left: "2%", size: 22, duration: "13s", delay: "-2s", drift: "18px", rotate: "160deg", opacity: 0.9 },
  { id: 2, left: "6%", size: 16, duration: "17s", delay: "-9s", drift: "-16px", rotate: "-140deg", opacity: 0.72, soloEscritorio: true },
  { id: 3, left: "10%", size: 26, duration: "15s", delay: "-5s", drift: "22px", rotate: "190deg", opacity: 0.85 },
  { id: 4, left: "14%", size: 18, duration: "19s", delay: "-12s", drift: "-20px", rotate: "-170deg", opacity: 0.7, soloEscritorio: true },
  { id: 5, left: "18%", size: 24, duration: "14s", delay: "-3s", drift: "14px", rotate: "145deg", opacity: 0.88 },
  { id: 6, left: "22%", size: 15, duration: "18s", delay: "-14s", drift: "-15px", rotate: "-180deg", opacity: 0.72, soloEscritorio: true },
  { id: 7, left: "26%", size: 28, duration: "15.5s", delay: "-7s", drift: "20px", rotate: "200deg", opacity: 0.86 },
  { id: 8, left: "30%", size: 17, duration: "20s", delay: "-16s", drift: "-14px", rotate: "-150deg", opacity: 0.68, soloEscritorio: true },
  { id: 9, left: "34%", size: 21, duration: "13.5s", delay: "-1s", drift: "16px", rotate: "175deg", opacity: 0.82 },
  { id: 10, left: "38%", size: 25, duration: "16.5s", delay: "-9s", drift: "-18px", rotate: "-195deg", opacity: 0.85, soloEscritorio: true },
  { id: 11, left: "42%", size: 16, duration: "15.5s", delay: "-4s", drift: "12px", rotate: "130deg", opacity: 0.75 },
  { id: 12, left: "46%", size: 23, duration: "17.5s", delay: "-12s", drift: "-16px", rotate: "-165deg", opacity: 0.84, soloEscritorio: true },
  { id: 13, left: "50%", size: 29, duration: "14.5s", delay: "-6s", drift: "24px", rotate: "210deg", opacity: 0.9 },
  { id: 14, left: "54%", size: 17, duration: "18.5s", delay: "-10s", drift: "-20px", rotate: "-145deg", opacity: 0.7, soloEscritorio: true },
  { id: 15, left: "58%", size: 20, duration: "15s", delay: "-2.5s", drift: "15px", rotate: "160deg", opacity: 0.82 },
  { id: 16, left: "62%", size: 15, duration: "16.5s", delay: "-14s", drift: "-12px", rotate: "-180deg", opacity: 0.72, soloEscritorio: true },
  { id: 17, left: "66%", size: 26, duration: "13.5s", delay: "-8s", drift: "18px", rotate: "185deg", opacity: 0.88 },
  { id: 18, left: "70%", size: 18, duration: "17s", delay: "-3.5s", drift: "-16px", rotate: "-155deg", opacity: 0.74, soloEscritorio: true },
  { id: 19, left: "74%", size: 22, duration: "14.5s", delay: "-11s", drift: "14px", rotate: "170deg", opacity: 0.86 },
  { id: 20, left: "78%", size: 16, duration: "19.5s", delay: "-6.5s", drift: "-18px", rotate: "-190deg", opacity: 0.68, soloEscritorio: true },
  { id: 21, left: "82%", size: 27, duration: "15.5s", delay: "-1.5s", drift: "20px", rotate: "195deg", opacity: 0.88 },
  { id: 22, left: "86%", size: 17, duration: "18s", delay: "-13.5s", drift: "-14px", rotate: "-160deg", opacity: 0.74, soloEscritorio: true },
  { id: 23, left: "90%", size: 23, duration: "14s", delay: "-4.5s", drift: "12px", rotate: "150deg", opacity: 0.84 },
  { id: 24, left: "94%", size: 19, duration: "16.5s", delay: "-10.5s", drift: "-20px", rotate: "-175deg", opacity: 0.78, soloEscritorio: true },
  { id: 25, left: "97%", size: 24, duration: "13s", delay: "-7.5s", drift: "-16px", rotate: "165deg", opacity: 0.86 },
];

const ANGLES = [0, 60, 120, 180, 240, 300];

function SnowflakeBranches() {
  return (
    <>
      {ANGLES.map((angle) => (
        <g key={angle} transform={`rotate(${angle} 50 50)`}>
          <line x1="50" y1="50" x2="50" y2="10" />
          <polyline points="42,20 50,27 58,20" />
          <polyline points="38,31 50,40 62,31" />
        </g>
      ))}
    </>
  );
}

export default function NieveFondo() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20 overflow-hidden"
    >
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <pattern
            id="frost-glitter"
            width="12"
            height="12"
            patternUnits="userSpaceOnUse"
          >
            <rect width="12" height="12" fill="#e6f4f9" />
            <circle cx="2" cy="2" r="1.2" fill="#ffffff" />
            <circle cx="7" cy="3" r="1.4" fill="#ffffff" />
            <circle cx="10" cy="8" r="1.1" fill="#ffffff" />
            <circle cx="4" cy="9" r="1.3" fill="#ffffff" />
            <circle cx="8" cy="11" r="0.9" fill="#cce5ef" />
            <circle cx="1" cy="6" r="0.9" fill="#cce5ef" />
          </pattern>
        </defs>
      </svg>

      {COPOS.map((copo) => {
        const style = {
          left: copo.left,
          width: `${copo.size}px`,
          height: `${copo.size}px`,
          "--flake-duration": copo.duration,
          "--flake-delay": copo.delay,
          "--flake-drift": copo.drift,
          "--flake-rotate": copo.rotate,
          "--flake-opacity": copo.opacity,
        } as CSSProperties;

        return (
          <span
            key={copo.id}
            style={style}
            className={`snowflake ${copo.soloEscritorio ? "hidden sm:block" : ""}`}
          >
            <svg
              viewBox="0 0 100 100"
              className="h-full w-full overflow-visible"
              fill="none"
            >
              {/* Capa 3D inferior azul hielo */}
              <g
                transform="translate(2.5, 3)"
                stroke="#b7d4e0"
                strokeWidth="6.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <SnowflakeBranches />
              </g>

              {/* Cuerpo cristalino con textura escarchada blanca */}
              <g
                stroke="url(#frost-glitter)"
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <SnowflakeBranches />
              </g>

              {/* Brillo central */}
              <circle cx="50" cy="50" r="3.2" fill="#ffffff" opacity="0.95" />
            </svg>
          </span>
        );
      })}
    </div>
  );
}
