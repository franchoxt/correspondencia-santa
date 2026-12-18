import CorrespondenciaApp from "@/components/CorrespondenciaApp";
import NieveFondo from "@/components/NieveFondo";
import {
  GamepadIcon,
  GamingPcIcon,
  SmartphoneIcon,
} from "@/components/TechIcons";
import { obtenerCartasRecientes } from "@/lib/store";
import type { CartaRegistro } from "@/lib/types";
import Image from "next/image";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  let initialCartas: CartaRegistro[] = [];
  try {
    initialCartas = await obtenerCartasRecientes(20);
  } catch (error) {
    console.error("Error al cargar cartas iniciales desde Firestore:", error);
  }

  return (
    <div className="cyber-grid-bg relative min-h-screen overflow-hidden bg-gradient-to-b from-[#070a14] via-[#0b1024] to-[#060913]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-cyan-500/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 right-1/4 h-80 w-80 rounded-full bg-fuchsia-500/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 h-96 w-[36rem] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-3xl"
      />

      <NieveFondo />

      <main className="relative z-10 mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
        <header className="mb-8 overflow-hidden rounded-3xl border border-cyan-400/35 bg-[#0b1122] shadow-[0_0_45px_-12px_rgba(34,211,238,0.45)] sm:mb-10">
          <div className="relative min-h-[245px] sm:min-h-[280px]">
            <Image
              src="/images/polo-norte-banner.jpg"
              alt="Aldea nevada del Polo Norte iluminada con luces de neón y tecnología navideña"
              fill
              priority
              sizes="(max-width: 1152px) 100vw, 1152px"
              className="object-cover object-center opacity-45 saturate-150"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#070a14] via-[#0b1122]/80 to-[#111936]/55"
            />

            <div className="relative z-10 flex min-h-[245px] flex-col items-center justify-center px-5 py-8 text-center sm:min-h-[280px] sm:px-10">
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/50 bg-[#0b1224]/85 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-cyan-300 shadow-[0_0_16px_rgba(34,211,238,0.3)] backdrop-blur-xs">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                North Pole Gaming Hub · Santa Tech Edition
              </div>

              <h1 className="neon-text-cyan mt-4 font-serif text-3xl font-bold tracking-tight text-white sm:text-5xl">
                La Correspondencia de{" "}
                <span className="bg-gradient-to-r from-cyan-300 via-fuchsia-300 to-rose-400 bg-clip-text text-transparent">
                  Santa Gamer
                </span>
              </h1>

              <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
                Envía tu carta directa al setup RGB del Polo Norte. Santa la
                lee desde su PC Gamer y su celular 5G para responderte sin lag.
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-400/40 bg-cyan-950/55 px-3 py-1.5 text-xs font-semibold text-cyan-200 shadow-[0_0_12px_rgba(34,211,238,0.2)]">
                  <GamingPcIcon className="h-4 w-4 text-cyan-300" />
                  PC Master Race RGB
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-xl border border-fuchsia-400/40 bg-fuchsia-950/50 px-3 py-1.5 text-xs font-semibold text-fuchsia-200 shadow-[0_0_12px_rgba(232,121,249,0.2)]">
                  <SmartphoneIcon className="h-4 w-4 text-fuchsia-300" />
                  Celular 5G Polo Norte
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-400/40 bg-emerald-950/50 px-3 py-1.5 text-xs font-semibold text-emerald-200 shadow-[0_0_12px_rgba(52,211,153,0.2)]">
                  <GamepadIcon className="h-4 w-4 text-emerald-300" />
                  Modo Co-Op Navideño
                </span>
              </div>
            </div>
          </div>
        </header>

        <CorrespondenciaApp initialCartas={initialCartas} />
      </main>
    </div>
  );
}
