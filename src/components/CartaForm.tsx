"use client";

import Image from "next/image";
import {
  GamepadIcon,
  GamingPcIcon,
  SmartphoneIcon,
} from "@/components/TechIcons";
import { MAX_CARTA_LENGTH } from "@/lib/types";

interface CartaFormProps {
  nombre: string;
  ciudad: string;
  carta: string;
  enviando: boolean;
  error: string | null;
  onNombreChange: (value: string) => void;
  onCiudadChange: (value: string) => void;
  onCartaChange: (value: string) => void;
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
}

const SUGERENCIAS_RAPIDAS = [
  "Santa, ¿qué specs tiene tu PC gamer en el Polo Norte? ¿Corre todo en Ultra?",
  "Este año me porté bien y sueño con mejorar mi setup gamer o mi celular.",
  "¿Qué juego estás viciando con los elfos antes de salir en el trineo?",
  "Te deseo cero lag, buen ping y mucha magia RGB para esta Nochebuena.",
];

export default function CartaForm({
  nombre,
  ciudad,
  carta,
  enviando,
  error,
  onNombreChange,
  onCiudadChange,
  onCartaChange,
  onSubmit,
}: CartaFormProps) {
  const restantes = MAX_CARTA_LENGTH - carta.length;
  const excedido = restantes < 0;

  const aplicarSugerencia = (sugerencia: string) => {
    if (!carta.trim()) {
      onCartaChange(sugerencia.slice(0, MAX_CARTA_LENGTH));
      return;
    }

    const combinada = `${carta.trim()} ${sugerencia}`;
    onCartaChange(combinada.slice(0, MAX_CARTA_LENGTH));
  };

  return (
    <section
      aria-labelledby="titulo-formulario"
      className="rounded-3xl border border-cyan-400/30 bg-[#0d1328]/90 p-6 shadow-[0_0_40px_-14px_rgba(34,211,238,0.35)] backdrop-blur-md sm:p-8"
    >
      <div className="mb-6">
        <div className="mb-4 flex items-center gap-4 rounded-2xl border border-fuchsia-400/30 bg-[#121a36]/85 p-3 shadow-[0_0_20px_-8px_rgba(232,121,249,0.3)]">
          <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-xl border border-cyan-400/40">
            <Image
              src="/images/elfos-taller.jpg"
              alt="Elfos tech recibiendo cartas digitales en el taller del Polo Norte"
              fill
              sizes="80px"
              className="object-cover brightness-95 contrast-110"
            />
          </div>
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/40 bg-cyan-950/70 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-cyan-300">
              <GamingPcIcon className="h-3.5 w-3.5" />
              Servidor Exprés · Polo Norte
            </span>
            <p className="mt-1 text-xs leading-snug text-slate-300">
              Los elfos procesan tu carta en su PC y la envían directo al
              celular y setup de Santa.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2
            id="titulo-formulario"
            className="neon-text-cyan font-serif text-2xl font-bold text-white sm:text-3xl"
          >
            Envía tu carta gamer
          </h2>
          <div className="flex items-center gap-1.5 text-cyan-300/90">
            <GamingPcIcon className="h-4 w-4" />
            <SmartphoneIcon className="h-4 w-4 text-fuchsia-300" />
            <GamepadIcon className="h-4 w-4 text-emerald-300" />
          </div>
        </div>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
          Completa tus datos y cuéntale a Santa tus deseos tech, juegos
          favoritos o metas para esta Navidad.
        </p>
      </div>

      <form onSubmit={onSubmit} className="space-y-5" noValidate>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="nombre"
              className="block text-sm font-semibold text-cyan-100"
            >
              Tu nombre o gamertag
            </label>
            <input
              id="nombre"
              name="nombre"
              type="text"
              required
              maxLength={80}
              disabled={enviando}
              value={nombre}
              onChange={(e) => onNombreChange(e.target.value)}
              placeholder="Ej. Sofía Martínez"
              className="mt-1.5 w-full rounded-xl border border-slate-700 bg-[#080d1d] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 transition focus:border-cyan-400 focus:bg-[#0b1228] focus:outline-none focus:ring-2 focus:ring-cyan-400/30 disabled:cursor-not-allowed disabled:opacity-60"
            />
          </div>

          <div>
            <label
              htmlFor="ciudad"
              className="block text-sm font-semibold text-cyan-100"
            >
              Tu ciudad / server
            </label>
            <input
              id="ciudad"
              name="ciudad"
              type="text"
              required
              maxLength={80}
              disabled={enviando}
              value={ciudad}
              onChange={(e) => onCiudadChange(e.target.value)}
              placeholder="Ej. Guadalajara"
              className="mt-1.5 w-full rounded-xl border border-slate-700 bg-[#080d1d] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 transition focus:border-cyan-400 focus:bg-[#0b1228] focus:outline-none focus:ring-2 focus:ring-cyan-400/30 disabled:cursor-not-allowed disabled:opacity-60"
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="carta"
              className="block text-sm font-semibold text-cyan-100"
            >
              Tu carta para Santa
            </label>
            <span
              className={`text-xs font-medium tabular-nums ${
                excedido
                  ? "text-rose-400"
                  : restantes <= 60
                    ? "text-amber-300"
                    : "text-cyan-300/80"
              }`}
            >
              {carta.length}/{MAX_CARTA_LENGTH}
            </span>
          </div>

          <textarea
            id="carta"
            name="carta"
            rows={5}
            required
            maxLength={MAX_CARTA_LENGTH}
            disabled={enviando}
            value={carta}
            onChange={(e) => onCartaChange(e.target.value)}
            placeholder="Querido Santa, este año quiero contarte..."
            className="mt-1.5 w-full resize-y rounded-xl border border-slate-700 bg-[#080d1d] px-3.5 py-3 text-sm leading-relaxed text-white placeholder:text-slate-500 transition focus:border-fuchsia-400 focus:bg-[#0b1228] focus:outline-none focus:ring-2 focus:ring-fuchsia-400/25 disabled:cursor-not-allowed disabled:opacity-60"
          />
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-fuchsia-300/90">
            Prompts rápidos gamer & tech
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {SUGERENCIAS_RAPIDAS.map((sugerencia) => (
              <button
                key={sugerencia}
                type="button"
                disabled={enviando}
                onClick={() => aplicarSugerencia(sugerencia)}
                className="rounded-full border border-fuchsia-400/35 bg-fuchsia-950/35 px-3 py-1.5 text-left text-xs font-medium text-fuchsia-100 transition hover:border-cyan-400/60 hover:bg-cyan-950/45 hover:text-cyan-200 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
              >
                + {sugerencia}
              </button>
            ))}
          </div>
        </div>

        {error && (
          <div
            role="alert"
            className="rounded-xl border border-rose-500/50 bg-rose-950/60 px-4 py-3 text-sm font-medium text-rose-200"
          >
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={enviando}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-rose-600 via-fuchsia-600 to-cyan-500 px-5 py-3.5 text-sm font-bold text-white shadow-[0_0_24px_rgba(232,121,249,0.45)] transition hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-[#0d1328] disabled:cursor-not-allowed disabled:opacity-65"
        >
          {enviando ? (
            <>
              <span
                aria-hidden="true"
                className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
              />
              Los elfos están enviando tu carta al setup de Santa...
            </>
          ) : (
            <>
              <GamepadIcon className="h-4 w-4" />
              Enviar carta al Polo Norte
            </>
          )}
        </button>
      </form>
    </section>
  );
}
