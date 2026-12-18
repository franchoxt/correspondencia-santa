import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";
import { guardarCarta, obtenerCartasRecientes } from "@/lib/store";
import { MAX_CARTA_LENGTH, type CartaRegistro } from "@/lib/types";

export const dynamic = "force-dynamic";

const SANTA_MODEL = "gemini-3.8-flash";
const PROJECT_ID = "gdp-event-plb4xp";
const LOCATION = "global";

const ai = new GoogleGenAI({
  vertexai: true,
  project: PROJECT_ID,
  location: LOCATION,
});

function parseStringField(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export async function GET() {
  try {
    const cartas = await obtenerCartasRecientes();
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
    console.error("Error al consultar cartas en Firestore:", error);
    return NextResponse.json(
      { cartas: [], error: "No se pudieron obtener las cartas recientes." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;

  try {
    const parsed = await request.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return NextResponse.json(
        { error: "El cuerpo de la solicitud debe ser un objeto JSON válido." },
        { status: 400 }
      );
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { error: "No se pudo leer el cuerpo JSON de la solicitud." },
      { status: 400 }
    );
  }

  const nombre = parseStringField(body.nombre);
  const ciudad = parseStringField(body.ciudad);
  const carta = parseStringField(body.carta);

  if (!nombre || !ciudad || !carta) {
    return NextResponse.json(
      {
        error:
          "Por favor completa los tres campos: tu nombre, tu ciudad y tu carta para Santa.",
      },
      { status: 400 }
    );
  }

  if (carta.length > MAX_CARTA_LENGTH) {
    return NextResponse.json(
      {
        error: `Tu carta no puede superar los ${MAX_CARTA_LENGTH} caracteres (actual: ${carta.length}).`,
      },
      { status: 400 }
    );
  }

  let respuesta = "";
  try {
    const aiResponse = await ai.models.generateContent({
      model: SANTA_MODEL,
      contents: `Nombre: ${nombre}\nCiudad: ${ciudad}\nCarta para Santa:\n${carta}`,
      config: {
        systemInstruction:
          "Eres Santa Claus que le gustan los PC´s y la tecnologia, respondiendo desde el Polo Norte en español. " +
          "Redacta una respuesta cálida, mágica, cercana y personalizada para el remitente al que tambien le gustan los PC´s, la tecnologia y es gamer, " +
          "mencionando su nombre, su ciudad y algún detalle de su carta. " +
          "Puedes mencionar a los elfos, a Rodolfo o al trineo, tambien a Elon Musk, Tim Cook, Gabe Newell. " +
          "Mantén un tono amable, esperanzador y festivo, en un solo párrafo o dos párrafos breves (máximo ~120 palabras), sin usar Markdown ni listas.",
      },
    });
    respuesta = aiResponse.text?.trim() ?? "";
  } catch (error) {
    console.error("Error al generar respuesta de Santa con Vertex AI:", error);
    return NextResponse.json(
      {
        error:
          "El taller del Polo Norte tuvo un problema temporal al responder tu carta. Intenta de nuevo en unos momentos.",
      },
      { status: 502 }
    );
  }

  if (!respuesta) {
    return NextResponse.json(
      {
        error:
          "Santa no pudo terminar de escribir la respuesta. Por favor intenta enviar tu carta nuevamente.",
      },
      { status: 502 }
    );
  }

  let registro: CartaRegistro = {
    id: crypto.randomUUID(),
    nombre,
    ciudad,
    carta,
    respuesta,
    createdAt: new Date().toISOString(),
  };

  try {
    registro = await guardarCarta({ nombre, ciudad, carta, respuesta });
  } catch (error) {
    console.error("Error al guardar la carta en Firestore:", error);
  }

  return NextResponse.json({ respuesta, carta: registro }, { status: 201 });
}
