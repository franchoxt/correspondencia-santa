"use client";

import { useCallback, useState } from "react";
import BuzonPostal, { type PestanaBuzon } from "@/components/BuzonPostal";
import CartaForm from "@/components/CartaForm";
import {
  MAX_CARTA_LENGTH,
  type CartaApiResponse,
  type CartaRegistro,
  type CartasListResponse,
} from "@/lib/types";

interface CorrespondenciaAppProps {
  initialCartas: CartaRegistro[];
}

export default function CorrespondenciaApp({
  initialCartas,
}: CorrespondenciaAppProps) {
  const [nombre, setNombre] = useState("");
  const [ciudad, setCiudad] = useState("");
  const [carta, setCarta] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [cargandoRecientes, setCargandoRecientes] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pestanaActiva, setPestanaActiva] = useState<PestanaBuzon>("postal");
  const [postalActual, setPostalActual] = useState<CartaRegistro | null>(
    initialCartas[0] ?? null
  );
  const [cartasRecientes, setCartasRecientes] =
    useState<CartaRegistro[]>(initialCartas);

  const recargarCartasRecientes = useCallback(async () => {
    setCargandoRecientes(true);
    try {
      const response = await fetch("/api/cartas", { cache: "no-store" });
      if (!response.ok) return;
      const data = (await response.json()) as CartasListResponse;
      if (Array.isArray(data.cartas)) {
        setCartasRecientes(data.cartas);
      }
    } finally {
      setCargandoRecientes(false);
    }
  }, []);

  const handleCambiarPestana = (pestana: PestanaBuzon) => {
    setPestanaActiva(pestana);
    if (pestana === "recientes") {
      void recargarCartasRecientes();
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    const nombreTrim = nombre.trim();
    const ciudadTrim = ciudad.trim();
    const cartaTrim = carta.trim();

    if (!nombreTrim || !ciudadTrim || !cartaTrim) {
      setError(
        "Por favor completa tu nombre, tu ciudad y tu carta antes de enviarla."
      );
      return;
    }

    if (cartaTrim.length > MAX_CARTA_LENGTH) {
      setError(
        `Tu carta no puede superar los ${MAX_CARTA_LENGTH} caracteres.`
      );
      return;
    }

    setEnviando(true);
    setPestanaActiva("postal");

    try {
      const [response] = await Promise.all([
        fetch("/api/carta", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            nombre: nombreTrim,
            ciudad: ciudadTrim,
            carta: cartaTrim,
          }),
        }),
        new Promise((resolve) => setTimeout(resolve, 1500)),
      ]);

      const data = (await response.json()) as Partial<CartaApiResponse> & {
        error?: string;
      };

      const respuestaTexto = data.respuesta ?? data.carta?.respuesta;

      if (!response.ok || !respuestaTexto) {
        setError(
          data.error ?? "No se pudo entregar tu carta. Inténtalo nuevamente."
        );
        return;
      }

      const registro: CartaRegistro = data.carta ?? {
        id: crypto.randomUUID(),
        nombre: nombreTrim,
        ciudad: ciudadTrim,
        carta: cartaTrim,
        respuesta: respuestaTexto,
        createdAt: new Date().toISOString(),
      };

      setPostalActual(registro);
      setCartasRecientes((prev) => [registro, ...prev].slice(0, 20));
      setCarta("");
    } catch {
      setError(
        "Ocurrió un problema de conexión con el Polo Norte. Intenta de nuevo."
      );
    } finally {
      setEnviando(false);
    }
  };

  const handleSeleccionarCarta = (registro: CartaRegistro) => {
    setPostalActual(registro);
    setPestanaActiva("postal");
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
      <div className="lg:col-span-6">
        <CartaForm
          nombre={nombre}
          ciudad={ciudad}
          carta={carta}
          enviando={enviando}
          error={error}
          onNombreChange={setNombre}
          onCiudadChange={setCiudad}
          onCartaChange={setCarta}
          onSubmit={handleSubmit}
        />
      </div>

      <div className="lg:col-span-6">
        <BuzonPostal
          pestanaActiva={pestanaActiva}
          postalActual={postalActual}
          cartasRecientes={cartasRecientes}
          enviando={enviando}
          cargandoRecientes={cargandoRecientes}
          onCambiarPestana={handleCambiarPestana}
          onSeleccionarCarta={handleSeleccionarCarta}
        />
      </div>
    </div>
  );
}
