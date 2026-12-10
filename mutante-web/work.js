/* ============================================================
   MUTANTE · REEL Y TRABAJOS
   Para cambiar un video, solo edita esta lista.
   - id:     el número del video en Vimeo (vimeo.com/123456789 → '123456789')
   - client: el cliente, en MAYÚSCULAS. Déjalo '' si no hay cliente.
   - title:  el nombre del proyecto, en MAYÚSCULAS.
   El orden de la lista es el orden en la web. Los dos primeros
   proyectos salen destacados en la portada, junto al reel.
   La miniatura y la duración se toman solas de Vimeo.
   (Opcional) dur: duración en segundos; thumb: ruta de otra imagen;
   sub: texto chico debajo del título (ej. 'Director / Nombre').
   ============================================================ */
var REEL = { id: '1254096088', reel: true, client: '', title: 'REEL MUTANTE' };
var PROJECTS = [
  { id: '1206556108', client: 'MASTER MCCAIN', title: "DIRECTOR'S CUT", dur: 51 },
  { id: '1254101757', client: '', sub: 'Director / Miguel Catalán', title: 'HOW MONEY TRAVELS - IA' },
  { id: '1206557216', client: 'SOLITAIRE CLASH', title: 'HALLOWEEN', dur: 60 },
  { id: '440510222', client: 'UNDER ARMOUR', title: 'LIFTS YOU UP!', dur: 52 },
  { id: '1118900579', client: 'HAVAL H6', title: 'PERFECTION OF TWO WORLDS', dur: 25 },
  { id: '1206553382', client: '', title: 'KFC HABANERO', dur: 30 },
  { id: '440512875', client: 'CONGELADOS MARINELA', title: 'TV COMMERCIALS', dur: 37 },
  { id: '717734637', client: '', title: 'ENSALADITAS', dur: 52 },
  { id: '1206295846', client: 'DIDI', title: 'LO BUENO ES QUE HAY DIDI', dur: 23 },
  { id: '518736282', client: 'KIA', title: 'ANTES TONY TRUE AND THE TIJUANA', dur: 187 },
  { id: '777081107', client: 'DELL TECHNOLOGIES', title: 'ALCHEMICAL REACTION', dur: 84 },
  { id: '1118878660', client: '', title: 'LIQUIDS REEL' }
];
