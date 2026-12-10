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
  { id: '1254101757', client: '', sub: 'Director / Miguel Catalán', title: 'HOW MONEY TRAVELS - IA' },
  { id: '1206556108', client: 'MASTER MCCAIN', sub: 'Director / Martín Pimentel', title: 'CRECIENDO JUNTOS', dur: 51 },
  { id: '1118900579', client: 'HAVAL H6', sub: 'Director / Xavier Velasco du Solier', title: 'PERFECTION OF TWO WORLDS', dur: 25 },
  { id: '1206557216', client: 'SOLITAIRE CLASH', sub: 'Director / Martín Pimentel', title: 'HALLOWEEN', dur: 60 },
  { id: '440510222', client: 'UNDER ARMOUR', sub: 'Director / Miguel Catalán', title: 'LIFTS YOU UP!', dur: 52 },
  { id: '440512875', client: 'MARINELA', sub: 'Director / Miguel Catalán', title: 'CONGELADOS', dur: 37 },
  { id: '1119967105', client: 'LULÚ', sub: 'Director / Xavier Velasco du Solier', title: 'DESTÁPATE', dur: 38 },
  { id: '1254097844', client: 'MUTANTE', title: 'REEL IA' },
  { id: '1206553382', client: 'KFC', sub: 'Director / Martín Pimentel', title: 'HABANERO', dur: 30 },
  { id: '1206295846', client: 'DIDI', sub: 'Director / Martín Pimentel', title: 'LO BUENO ES', dur: 23 },
  { id: '1118898872', client: 'PASCUAL', sub: 'Director / Xavier Velasco du Solier', title: 'NAVIDAD' },
  { id: '1205927882', client: '', sub: 'Director / Martín Pimentel', title: 'REPSOL' },
  { id: '198868243', client: 'SHORTFILM', sub: 'Director / Xavier Velasco du Solier', title: 'FERRUM DOMINA' },
  { id: '1254094608', client: 'MUTANTE', title: 'REEL EXPERIENCIAS DIGITAL' },
  { id: '518736282', client: 'KIA', sub: 'Director / Miguel Catalán', title: 'ANTES TONY TRUE', dur: 187 },
  { id: '777081107', client: 'DELL', sub: 'Director / Xavier Velasco du Solier', title: 'A CHEMICAL REACTION DOCU', dur: 84 },
  { id: '717734637', client: '', sub: 'Director / Martín Pimentel', title: 'ENSALADITAS', dur: 52 },
  { id: '1118878660', client: 'MUTANTE', title: 'LIQUIDS REEL' },
  { id: '1119875551', client: 'COZUMEL', sub: 'Director / Xavier Velasco du Solier', title: 'THERE IS A NEW COZUMEL' },
  { id: '502424840', client: 'EA SPORTS', sub: 'Director / Xavier Velasco du Solier', title: 'TITÁN RAÚL JIMENEZ' },
  { id: '672536431', client: 'BRUGAL', title: 'MENCHACA' }
];
