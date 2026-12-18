import { FieldValue, Firestore, Timestamp } from "@google-cloud/firestore";
import type { CartaInput, CartaRegistro } from "./types";

const COLLECTION_NAME = "cartas";
const DEFAULT_LIMIT = 20;
const PROJECT_ID = process.env.GOOGLE_CLOUD_PROJECT || "gdp-event-plb4xp";

declare global {
  var __santaFirestore: Firestore | undefined;
}

function getFirestoreClient(): Firestore {
  if (!globalThis.__santaFirestore) {
    globalThis.__santaFirestore = new Firestore({
      projectId: PROJECT_ID,
    });
  }
  return globalThis.__santaFirestore;
}

function toIsoString(value: unknown): string {
  if (value instanceof Timestamp) {
    return value.toDate().toISOString();
  }
  if (value instanceof Date) {
    return value.toISOString();
  }
  if (typeof value === "string") {
    return value;
  }
  return new Date().toISOString();
}

export interface GuardarCartaInput extends CartaInput {
  respuesta: string;
}

/**
 * Guarda una carta en la colección `cartas` de Firestore con timestamp del servidor.
 */
export async function guardarCarta({
  nombre,
  ciudad,
  carta,
  respuesta,
}: GuardarCartaInput): Promise<CartaRegistro> {
  const db = getFirestoreClient();
  const docRef = await db.collection(COLLECTION_NAME).add({
    nombre,
    ciudad,
    carta,
    respuesta,
    createdAt: FieldValue.serverTimestamp(),
  });

  return {
    id: docRef.id,
    nombre,
    ciudad,
    carta,
    respuesta,
    createdAt: new Date().toISOString(),
  };
}

/**
 * Devuelve las cartas más recientes ordenadas por `createdAt` descendente
 * con únicamente los campos públicos: id, nombre, ciudad, respuesta y createdAt.
 */
export async function obtenerCartasRecientes(
  limite = DEFAULT_LIMIT
): Promise<CartaRegistro[]> {
  const db = getFirestoreClient();
  const snapshot = await db
    .collection(COLLECTION_NAME)
    .orderBy("createdAt", "desc")
    .limit(limite)
    .select("nombre", "ciudad", "respuesta", "createdAt")
    .get();

  return snapshot.docs.map((doc) => {
    const data = doc.data();
    return {
      id: doc.id,
      nombre: typeof data.nombre === "string" ? data.nombre : "",
      ciudad: typeof data.ciudad === "string" ? data.ciudad : "",
      respuesta: typeof data.respuesta === "string" ? data.respuesta : "",
      createdAt: toIsoString(data.createdAt),
    };
  });
}
