export const MAX_CARTA_LENGTH = 500;

export interface CartaInput {
  nombre: string;
  ciudad: string;
  carta: string;
}

export interface CartaRegistro {
  id: string;
  nombre: string;
  ciudad: string;
  carta?: string;
  respuesta: string;
  createdAt: string;
}

export interface CartaApiResponse {
  respuesta: string;
  carta: CartaRegistro;
}

export interface CartasListResponse {
  cartas: CartaRegistro[];
}
