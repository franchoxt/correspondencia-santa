"use client";

import Image from "next/image";
import {
  GamepadIcon,
  GamingPcIcon,
  SmartphoneIcon,
} from "@/components/TechIcons";
import type { CartaRegistro } from "@/lib/types";

export type PestanaBuzon = "postal" | "recientes";

interface BuzonPostalProps {
  pestanaActiva: PestanaBuzon;
  postalActual: CartaRegistro | null;
  cartasRecientes: CartaRegistro[];
  enviando: boolean;
  cargandoRecientes: boolean;
  onCambiarPestana: (pestana: PestanaBuzon) => void;
  onSeleccionarCarta: (carta: CartaRegistro) => void;
}

function formatearFecha(iso: string): string {
  try {
    return new Intl.DateTimeFormat("es-ES", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export default function BuzonPostal({
  pestanaActiva,
  postalActual,
  cartasRecientes,
  enviando,
  cargandoRecientes,
  onCambiarPestana,
  onSeleccionarCarta,
}: BuzonPostalProps) {
  return (
    <section
      aria-labelledby="titulo-buzon"
      className="flex flex-col rounded-3xl border border-fuchsia-400/30 bg-[#0d1328]/90 p-6 shadow-[0_0_40px_-14px_rgba(232,121,249,0.3)] backdrop-blur-md sm:p-8"
    >
      <div className="flex flex-col gap-4 border-b border-slate-700/80 pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2
            id="titulo-buzon"
            className="neon-text-magenta font-serif text-2xl font-bold text-white"
          >
            Buzón Cyber-Postal
          </h2>
          <p className="mt-1 text-sm text-slate-300">
            Respuestas transmitidas desde la PC Gamer y celular 5G de Santa.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Vistas del buzón postal"
          className="inline-flex rounded-xl border border-slate-700/80 bg-[#080d1d] p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={pestanaActiva === "postal"}
            onClick={() => onCambiarPestana("postal")}
            className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
              pestanaActiva === "postal"
                ? "bg-gradient-to-r from-cyan-500/25 to-fuchsia-500/25 text-cyan-200 shadow-[0_0_12px_rgba(34,211,238,0.25)] ring-1 ring-cyan-400/50"
                : "text-slate-400 hover:text-white"
            }`}
          >
            Postal de Santa
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={pestanaActiva === "recientes"}
            onClick={() => onCambiarPestana("recientes")}
            className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
              pestanaActiva === "recientes"
                ? "bg-gradient-to-r from-emerald-500/25 to-cyan-500/25 text-emerald-200 shadow-[0_0_12px_rgba(52,211,153,0.25)] ring-1 ring-emerald-400/50"
                : "text-slate-400 hover:text-white"
            }`}
          >
            Cartas recientes ({cartasRecientes.length})
          </button>
        </div>
      </div>

      <div className="mt-6 flex-1">
        {enviando ? (
          <div
            role="status"
            aria-live="polite"
            className="flex min-h-[320px] flex-col items-center justify-center rounded-2xl border border-dashed border-cyan-400/50 bg-[#080d1d]/90 p-8 text-center shadow-[inset_0_0_30px_rgba(34,211,238,0.1)]"
          >
            <div className="relative h-28 w-36 overflow-hidden rounded-2xl border border-cyan-400/50 shadow-[0_0_20px_rgba(34,211,238,0.3)]">
              <Image
                src="/images/elfos-taller.jpg"
                alt="Elfos entregando cartas en el taller tech del Polo Norte"
                fill
                sizes="144px"
                className="object-cover"
              />
            </div>
            <p className="neon-text-cyan mt-4 font-serif text-xl font-bold text-cyan-200">
              Conectando con el setup de Santa...
            </p>
            <p className="mt-2 max-w-sm text-sm text-slate-300">
              Los elfos están compilando tu carta en la PC RGB y sincronizando
              la respuesta sin lag.
            </p>
          </div>
        ) : pestanaActiva === "postal" ? (
          postalActual ? (
            <div key={postalActual.id} className="relative pt-1">
              <div
                aria-hidden="true"
                className="mx-3 h-5 rounded-t-2xl border-x border-t border-cyan-400/30 bg-[#0b1228] shadow-inner"
              />

              <article className="postcard-emerge postcard-stamp-frame relative z-10 mx-2 -mt-3 overflow-hidden rounded-2xl shadow-[0_0_35px_-6px_rgba(34,211,238,0.4)]">
                <div className="overflow-hidden rounded-xl border border-cyan-400/30 bg-[#0b1120]">
                  <div className="relative h-40 w-full sm:h-48">
                    <Image
                      src="/images/santa-renos-trineo.jpg"
                      alt="Santa Claus volando en su trineo con Rodolfo y los renos bajo un cielo estrellado"
                      fill
                      sizes="(max-width: 1024px) 100vw, 540px"
                      className="object-cover object-center brightness-90 contrast-110"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0b1120] via-[#0b1120]/30 to-transparent"
                    />
                    <div className="absolute right-3 top-3 flex items-center gap-1.5 rounded-full border border-cyan-400/50 bg-[#070a14]/80 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-cyan-300 backdrop-blur-xs">
                      <GamingPcIcon className="h-3.5 w-3.5" />
                      <SmartphoneIcon className="h-3.5 w-3.5 text-fuchsia-300" />
                      <span>RGB Sync</span>
                    </div>
                  </div>
                  <div className="px-6 pb-8 pt-2 sm:px-7 sm:pb-10">
                    <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-700/80 pb-4">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-widest text-cyan-300">
                          Correo Cyber-Aéreo · Polo Norte
                        </p>
                        <h3 className="mt-1 font-serif text-xl font-bold text-white">
                          Para {postalActual.nombre}
                        </h3>
                        <p className="text-sm font-medium text-slate-300">
                          Destino: {postalActual.ciudad}
                        </p>
                      </div>

                      <div className="flex items-center gap-2.5">
                        <div className="flex h-14 w-14 shrink-0 -rotate-6 flex-col items-center justify-center rounded-full border-2 border-dashed border-fuchsia-400/80 bg-fuchsia-950/50 p-1 text-center text-[9px] font-bold uppercase leading-tight text-fuchsia-200 shadow-[0_0_12px_rgba(232,121,249,0.3)]">
                          <span>Polo</span>
                          <span>Norte</span>
                          <span className="text-[8px] font-normal text-cyan-300">
                            5G · 24 DIC
                          </span>
                        </div>

                        <div className="stamp-perforated flex h-16 w-14 shrink-0 flex-col items-center justify-center border border-cyan-400/50 px-1.5 py-1 text-center shadow-[0_0_12px_rgba(34,211,238,0.25)]">
                          <GamepadIcon className="h-4 w-4 text-cyan-300" />
                          <span className="mt-1 text-[8px] font-bold uppercase tracking-wider text-fuchsia-300">
                            Gamer
                          </span>
                          <span className="text-[8px] font-semibold text-emerald-300">
                            NP-RTX
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 space-y-4">
                      <p className="font-hand text-[17px] leading-relaxed text-slate-100">
                        {postalActual.respuesta}
                      </p>

                      {postalActual.carta && (
                        <div className="rounded-xl border border-cyan-400/30 bg-[#080d1d] p-3.5">
                          <p className="text-xs font-semibold uppercase tracking-wide text-cyan-300">
                            Tu mensaje enviado
                          </p>
                          <p className="mt-1 text-sm italic leading-relaxed text-slate-300">
                            &ldquo;{postalActual.carta}&rdquo;
                          </p>
                        </div>
                      )}
                    </div>

                    <footer className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-slate-700/80 pt-4 text-xs text-slate-400">
                      <span className="neon-text-magenta font-hand text-lg font-bold text-fuchsia-300">
                        Santa Claus · Gamer &amp; Tech, Polo Norte
                      </span>
                      <span>{formatearFecha(postalActual.createdAt)}</span>
                    </footer>
                  </div>
                </div>
              </article>

              <div
                aria-hidden="true"
                className="relative z-20 -mt-7 overflow-hidden rounded-b-3xl border border-cyan-400/30 bg-gradient-to-b from-[#0d1428] to-[#080d1d] px-6 pb-5 pt-9 shadow-[0_14px_28px_-14px_rgba(0,0,0,0.6)]"
              >
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-11 opacity-95"
                  style={{
                    background:
                      "linear-gradient(to bottom right, #080d1d 50%, transparent 50.5%), linear-gradient(to bottom left, #080d1d 50%, transparent 50.5%)",
                    backgroundSize: "50% 100%",
                    backgroundPosition: "left top, right top",
                    backgroundRepeat: "no-repeat",
                  }}
                />
                <div className="pointer-events-none absolute inset-x-0 top-0 h-2 bg-gradient-to-b from-cyan-400/20 to-transparent" />

                <div className="relative flex flex-col items-center justify-center text-center">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-fuchsia-400/60 bg-gradient-to-br from-rose-600 to-fuchsia-600 text-xs font-bold text-white shadow-[0_0_15px_rgba(232,121,249,0.5)]">
                    ★
                  </div>
                  <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-cyan-300/90">
                    Sobre Cyber-Oficial · Polo Norte
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex min-h-[320px] flex-col items-center justify-center rounded-2xl border border-dashed border-cyan-400/40 bg-[#080d1d]/80 p-8 text-center">
              <div className="relative h-32 w-48 overflow-hidden rounded-2xl border border-cyan-400/40 shadow-[0_0_20px_rgba(34,211,238,0.25)]">
                <Image
                  src="/images/santa-renos-trineo.jpg"
                  alt="Santa Claus y sus renos listos para despegar desde el Polo Norte"
                  fill
                  sizes="192px"
                  className="object-cover"
                />
              </div>
              <h3 className="mt-4 font-serif text-xl font-bold text-white">
                Tu postal gamer aparecerá aquí
              </h3>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-300">
                Envía tu carta desde el panel izquierdo y Santa te responderá
                desde su PC Gamer y celular 5G al instante.
              </p>
            </div>
          )
        ) : cargandoRecientes ? (
          <div className="flex min-h-[320px] items-center justify-center rounded-2xl border border-slate-700 bg-[#080d1d] p-8 text-sm font-medium text-cyan-200">
            Cargando cartas recientes del servidor...
          </div>
        ) : cartasRecientes.length === 0 ? (
          <div className="flex min-h-[320px] flex-col items-center justify-center rounded-2xl border border-dashed border-emerald-400/40 bg-[#080d1d]/80 p-8 text-center">
            <div className="relative h-32 w-32 overflow-hidden rounded-2xl border border-emerald-400/40 shadow-[0_0_18px_rgba(52,211,153,0.25)]">
              <Image
                src="/images/arbol-navidad.jpg"
                alt="Árboles navideños decorados con luces y regalos en la nieve"
                fill
                sizes="128px"
                className="object-cover"
              />
            </div>
            <h3 className="mt-4 font-serif text-xl font-bold text-white">
              El buzón aún está vacío
            </h3>
            <p className="mt-2 max-w-sm text-sm text-slate-300">
              Sé el primer player en enviar una carta al Polo Norte hoy.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center gap-3.5 rounded-2xl border border-emerald-400/30 bg-[#080d1d]/90 p-3">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-emerald-400/40">
                <Image
                  src="/images/arbol-navidad.jpg"
                  alt="Árboles navideños junto al buzón del Polo Norte"
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              </div>
              <p className="text-xs leading-relaxed text-slate-300">
                Cartas guardadas en el árbol RGB del Polo Norte. Pulsa{" "}
                <strong className="font-semibold text-cyan-300">
                  Ver postal
                </strong>{" "}
                para leer la respuesta de Santa.
              </p>
            </div>

            <ul className="space-y-3">
              {cartasRecientes.map((item) => (
                <li
                  key={item.id}
                  className="rounded-2xl border border-slate-700/80 bg-[#080d1d]/90 p-4 shadow-xs transition hover:border-cyan-400/50 hover:shadow-[0_0_16px_rgba(34,211,238,0.18)]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="text-sm font-bold text-white">
                        {item.nombre}{" "}
                        <span className="font-normal text-cyan-300/80">
                          · {item.ciudad}
                        </span>
                      </p>
                      <p className="text-xs text-slate-400">
                        {formatearFecha(item.createdAt)}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSeleccionarCarta(item)}
                      className="rounded-lg border border-fuchsia-400/40 bg-fuchsia-950/45 px-3 py-1.5 text-xs font-semibold text-fuchsia-200 transition hover:border-cyan-400/60 hover:bg-cyan-950/60 hover:text-cyan-200"
                    >
                      Ver postal
                    </button>
                  </div>

                  <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-slate-300">
                    &ldquo;{item.carta ?? item.respuesta}&rdquo;
                  </p>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
