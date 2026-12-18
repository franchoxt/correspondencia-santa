import { NextResponse } from "next/server";
import { obtenerCartasRecientes } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const cartas = await obtenerCartasRecientes(20);
    return NextResponse.json(
      { cartas },
      {
        status: 200,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (error) {
    console.error("Error al consultar cartas recientes en Firestore:", error);
    return NextResponse.json(
      { cartas: [], error: "No se pudieron cargar las cartas recientes." },
      {
        status: 500,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  }
}
