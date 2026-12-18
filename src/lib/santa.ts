import type { CartaInput } from "./types";

type PlantillaSanta = (datos: CartaInput) => string;

const PLANTILLAS_SANTA: PlantillaSanta[] = [
  ({ nombre, ciudad }) =>
    `¡Jo, jo, jo! Querido/a ${nombre}, muchas gracias por tu hermosa carta enviada desde ${ciudad}. ` +
    `Esta mañana los elfos la colocaron justo sobre mi escritorio junto a una taza de chocolate caliente, y la leí con una enorme sonrisa. ` +
    `Rodolfo ya está practicando su vuelo nocturno para iluminar el camino del trineo sobre ${ciudad} esta Nochebuena. ` +
    `Sigue compartiendo alegría con quienes te rodean; ¡el Polo Norte nunca olvida a quienes escriben con el corazón!`,

  ({ nombre, ciudad }) =>
    `¡Saludos nevados hasta ${ciudad}, ${nombre}! Agradezco muchísimo que te hayas tomado el tiempo de escribirme esta carta tan especial. ` +
    `Aquí en el taller, los elfos no paran de envolver ilusiones mientras revisan la ruta del trineo por todo el mapa. ` +
    `Rodolfo se emocionó al escuchar tu nombre y promete brillar con más fuerza cuando pasemos por el cielo de ${ciudad}. ` +
    `Te mando un abrazo enorme lleno de magia navideña y los mejores deseos para estas fiestas.`,

  ({ nombre, ciudad }) =>
    `Mi estimado/a ${nombre}, tu carta desde ${ciudad} llegó volando directo al buzón principal del Polo Norte. ¡Muchas gracias por tus palabras! ` +
    `Los elfos la celebraron con villancicos en la sala de correo, y yo ya anoté tus deseos en mi gran libro dorado. ` +
    `El trineo está casi listo y Rodolfo lidera al equipo con mucho entusiasmo para llevar esperanza a cada rincón de ${ciudad}. ` +
    `Nunca dejes de creer en la calidez de la Navidad.`,

  ({ nombre, ciudad }) =>
    `¡Jo, jo, jo! Qué alegría recibir tu carta desde ${ciudad}, querido/a ${nombre}. Te agradezco de corazón por compartir tus pensamientos conmigo. ` +
    `Incluso en los días más fríos del Ártico, mensajes como el tuyo abrigan el taller entero: los elfos ya están dando los últimos retoques al trineo ` +
    `y Rodolfo se asegura de que ninguna nube nos impida visitar ${ciudad}. ` +
    `Que la luz, la paz y el cariño llenen tu hogar esta Navidad.`,
];

/**
 * Genera una respuesta cálida y festiva de Santa usando plantillas en español.
 * Esta función está aislada para poder reemplazarse fácilmente por una llamada a un modelo de IA.
 */
export function generarRespuesta({ nombre, ciudad, carta }: CartaInput): string {
  const semilla = `${nombre}:${ciudad}:${carta.length}`;
  let hash = 0;
  for (let i = 0; i < semilla.length; i += 1) {
    hash = (hash * 31 + semilla.charCodeAt(i)) >>> 0;
  }

  const plantilla = PLANTILLAS_SANTA[hash % PLANTILLAS_SANTA.length];
  return plantilla({ nombre, ciudad, carta });
}
