import { PiezaVideo } from './pieza-video';

/** Archivo de prédicas de la web. Añadir una nueva es escribir una entrada más en
 *  `PREDICAS`: no hace falta tocar ningún componente.
 */
export const PREDICAS: readonly PiezaVideo[] = [
  {
    id: 'QlsyosIQS0U',
    titulo: 'Lo que gobierna tu corazón',
    youtubeId: 'QlsyosIQS0U',
    fecha: '15 de noviembre de 2026',
    duracion: '39:34',
    resumen:
      'Las circunstancias que vives no determinan quién eres: revelan lo que gobierna tu corazón. Dios llevó a Israel cuarenta años por el desierto «para saber lo que había en tu corazón». Ante el mismo gigante, Saúl tembló y David confió; en el desierto, Jesús rechazó el atajo, y en Getsemaní dijo: «No sea como yo quiero, sino como tú».',
    aviso: null,
    esEjemplo: false,
    pasaje: 'Deuteronomio 8:2',
    predicador: 'Francisco Manuel López',
    spotifyUrl: 'https://open.spotify.com/episode/1wyUOPKGefoLFMOqaKtpQ1',
  },
  {
    id: 'mSmpdLH1Nzg',
    titulo: '¿Qué clase de tierra eres?',
    youtubeId: 'mSmpdLH1Nzg',
    fecha: '1 de noviembre de 2026',
    duracion: '53:41',
    resumen:
      'La semilla es la misma para todos; lo que cambia es la tierra donde cae. Junto al camino, en pedregales, entre espinos o en buena tierra: la parábola del sembrador es un espejo para examinar tu propio corazón.',
    aviso: null,
    esEjemplo: false,
    pasaje: 'Lucas 8:4-15; Mateo 13',
    predicador: 'Francisco Manuel López',
    spotifyUrl: 'https://open.spotify.com/episode/0tZY5SmDvea17ii4KenQYO',
  },
  {
    id: 'fipaV5GHs3c',
    titulo: 'El Dios de Toda Gracia',
    youtubeId: 'fipaV5GHs3c',
    fecha: '11 de octubre de 2026',
    duracion: '32:47',
    resumen:
      'La misericordia te libra del castigo que mereces; la gracia te da un regalo que no mereces. La gracia de Dios no solo te salva: te sostiene cada día, también en la tormenta.',
    aviso: null,
    esEjemplo: false,
    pasaje: '1 Pedro 5:10',
    predicador: 'Francisco Manuel López',
    spotifyUrl: 'https://open.spotify.com/episode/5uCqMFoovY9mcVkdgzUEx4',
  },
  {
    id: 'r-gC0bbtf4M',
    titulo: 'La Guía del Espíritu Santo: de la gracia al poder sobre el pecado',
    youtubeId: 'r-gC0bbtf4M',
    fecha: '20 de septiembre de 2026',
    duracion: '53:18',
    resumen:
      '¿Quién lleva el volante de tu vida? Igual que no oyes el GPS con la música a todo volumen, no puedes oír al Espíritu Santo si no apagas las otras voces, empezando por la de tu propio corazón. Un mensaje sobre cómo dejar de vivir solo en la gracia y empezar a vivir en el poder de Dios sobre el pecado.',
    aviso: null,
    esEjemplo: false,
    pasaje: 'Jeremías 17:9',
    predicador: 'Francisco Manuel López',
    spotifyUrl: 'https://open.spotify.com/episode/4iSuxeoJlYZuahwfVf3JqY',
  },
  {
    id: 'FOvhXSzbjn0',
    titulo: 'Zoe: ¿Vives o existes?',
    youtubeId: 'FOvhXSzbjn0',
    fecha: '13 de septiembre de 2026',
    duracion: '37:39',
    resumen:
      'Una confrontante enseñanza sobre la diferencia entre la mera existencia biológica (Bíos) y la verdadera vida divina en abundancia (Zoe) que solo podemos experimentar al reconectarnos con Jesucristo.',
    aviso: null,
    esEjemplo: false,
    // La descripción del vídeo no cita un pasaje bíblico: no se deduce uno.
    pasaje: null,
    predicador: 'Francisco Manuel López',
    spotifyUrl: 'https://open.spotify.com/episode/4naQjM4SowkeEGMStZBnRI',
  },
  {
    id: 'JGxcLFu9t0g',
    titulo: 'El renuevo',
    youtubeId: 'JGxcLFu9t0g',
    fecha: '7 de septiembre de 2026',
    duracion: '42:51',
    resumen:
      'Predicación basada en la profecía de Zacarías 6:12, que nos recuerda que Dios rompe esquemas y tradiciones para traer esperanza en medio del desánimo y los escombros de la vida. A través del significado profundo del Renuevo y del sacrificio de Jesucristo, este mensaje revela cómo la presencia divina es la única capaz de hacer brotar vida, restauración y fruto donde solo había sequedad y muerte.',
    aviso: null,
    esEjemplo: false,
    pasaje: 'Zacarías 6:12-13',
    predicador: 'Francisco Manuel López',
    spotifyUrl: 'https://open.spotify.com/episode/3KqoHfTA8bbgANdIWJLFTx',
  },
];

/** Prédicas reales (no ejemplo). */
export const PREDICAS_REALES: readonly PiezaVideo[] = PREDICAS.filter((p) => !p.esEjemplo);
