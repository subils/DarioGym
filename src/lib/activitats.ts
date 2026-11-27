// Activitats dirigides: nombres y textos de dariogym.es/activitats-dirigides/ (en castellano allí;
// en catalán e inglés, traducidos) y horario de la imagen de esa misma página (WhatsApp-Image-2026-08-06, noviembre de
// 2026). Las clases son de lunes a viernes. No inventar horas: si cambia el horario, se cambia aquí.

import { weekdayRange, weekdayShort, type Lang } from "../i18n/ui";

export type ActivityId = "gap" | "hiit" | "tono" | "core" | "tabata" | "estiraments" | "abdominals" | "personal";

export interface Activity {
  id: ActivityId;
  name: Record<Lang, string>;
  description: Record<Lang, string>;
}

// Castellano: el texto de la web actual (sin «en solo 45 minutos» en HIIT: el horario dice 60).
// Catalán e inglés: traducidos de ese texto.
export const activities: Activity[] = [
  {
    id: "hiit",
    name: { ca: "HIIT", es: "HIIT", en: "HIIT" },
    description: {
      ca: "Intervals d’alta intensitat que disparen el metabolisme. Cremes greix durant i després de la classe.",
      es: "Intervalos de alta intensidad que disparan tu metabolismo. Quemas grasa durante y después de la clase.",
      en: "High-intensity intervals that fire up your metabolism. You burn fat during and after the class.",
    },
  },
  {
    id: "gap",
    name: { ca: "GAP", es: "GAP", en: "GAP" },
    description: {
      ca: "Glutis, abdomen i cames en una sola sessió. Cames més fermes, abdomen més marcat i una rutina que notes en poques setmanes.",
      es: "Glúteos, abdomen y piernas en una sola sesión. Piernas más firmes, abdomen más marcado y una rutina que sí notas en pocas semanas.",
      en: "Glutes, abs and legs in a single session. Firmer legs, a more defined core and a routine you’ll notice within weeks.",
    },
  },
  {
    id: "tono",
    name: { ca: "Tono", es: "Tono", en: "Tono" },
    description: {
      ca: "Força i resistència muscular amb càrregues progressives. Guanyes to real, millor postura i un cos més ferm cada setmana.",
      es: "Fuerza y resistencia muscular con cargas progresivas. Ganas tono real, mejor postura y un cuerpo más firme cada semana.",
      en: "Strength and muscular endurance with progressive loads. Real tone, better posture and a firmer body every week.",
    },
  },
  {
    id: "core",
    name: { ca: "Core", es: "Core", en: "Core" },
    description: {
      ca: "Estabilitat des del centre del cos. Menys mal d’esquena, més equilibri i més rendiment a la resta d’entrenaments.",
      es: "Estabilidad desde el centro del cuerpo. Menos dolor de espalda, más equilibrio y mejor rendimiento en el resto de tus entrenamientos.",
      en: "Stability from the centre of your body. Less back pain, better balance and stronger performance in the rest of your training.",
    },
  },
  {
    id: "tabata",
    name: { ca: "Tabata", es: "Tabata", en: "Tabata" },
    description: {
      ca: "20 segons al límit, 10 de descans, vuit rondes. La manera més ràpida de millorar la resistència i accelerar el metabolisme.",
      es: "20 segundos al límite, 10 de descanso, ocho rondas. La forma más rápida de mejorar tu resistencia y acelerar tu metabolismo.",
      en: "20 seconds all out, 10 seconds rest, eight rounds. The fastest way to build endurance and speed up your metabolism.",
    },
  },
  {
    id: "estiraments",
    name: { ca: "Estiraments", es: "Estiramientos", en: "Stretching" },
    description: {
      ca: "Mobilitat i recuperació activa guiada per un professional. Entrenes millor, et lesiones menys i el teu cos ho agraeix.",
      es: "Movilidad y recuperación activa guiada por un profesional. Entrenas mejor, te lesionas menos y tu cuerpo lo agradece cada semana.",
      en: "Mobility and active recovery led by a professional. You train better, get injured less and your body thanks you for it.",
    },
  },
  {
    id: "abdominals",
    name: { ca: "Abdominals", es: "Abdominales", en: "Abs" },
    description: {
      ca: "Treball específic de la zona mitjana. Força, estabilitat i aquell abdomen definit que costa tant aconseguir pel teu compte.",
      es: "Trabajo específico de la zona media. Fuerza, estabilidad y ese abdomen definido que cuesta tanto conseguir por tu cuenta.",
      en: "Focused work on your midsection. Strength, stability and the defined abs that are so hard to get on your own.",
    },
  },
  {
    id: "personal",
    name: { ca: "Entrenament personal", es: "Entrenamiento personal", en: "Personal training" },
    description: {
      ca: "Un entrenador només per a tu, sessió a sessió. El camí més ràpid cap al teu objectiu sense perdre temps ni motivació.",
      es: "Un entrenador solo para ti, sesión a sesión. El camino más rápido para llegar a tu objetivo sin perder tiempo ni motivación.",
      en: "A coach just for you, session by session. The fastest route to your goal without losing time or motivation.",
    },
  },
];

// Franjas del horario (minutos desde las 0:00) y, por columna, la clase de dilluns a divendres
// (null = sin clase). Tal cual la imagen del gimnasio.
type Day = ActivityId | null;
export const timetable: { start: string; end: string; days: [Day, Day, Day, Day, Day] }[] = [
  { start: "8:00", end: "9:00", days: ["gap", "tono", "gap", "tono", "gap"] },
  { start: "9:15", end: "10:15", days: ["hiit", "hiit", "tono", "hiit", "hiit"] },
  { start: "10:30", end: "11:30", days: [null, null, "hiit", null, null] },
  { start: "12:00", end: "12:45", days: ["core", "gap", "core", "gap", "core"] },
  { start: "13:00", end: "14:00", days: ["tabata", "core", "tono", "core", "tabata"] },
  { start: "17:00", end: "18:00", days: ["tabata", "hiit", "hiit", "hiit", "tabata"] },
  { start: "18:30", end: "19:00", days: [null, "estiraments", null, "estiraments", null] },
  { start: "19:30", end: "20:30", days: ["hiit", "hiit", "hiit", "hiit", "hiit"] },
  { start: "20:45", end: "21:00", days: ["abdominals", null, "abdominals", null, "abdominals"] },
];

const toMin = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
};

// Duración de las clases de una actividad, en minutos (p. ej. «45–60 min»)
export function durationLabel(id: ActivityId) {
  const mins = timetable
    .filter((s) => s.days.includes(id))
    .map((s) => toMin(s.end) - toMin(s.start));
  if (!mins.length) return "";
  const lo = Math.min(...mins), hi = Math.max(...mins);
  return lo === hi ? `${lo} min` : `${lo}–${hi} min`;
}

// Días de la semana con clase (p. ej. «Dl · Dc · Dv» o «Dl–Dv»)
export function daysLabel(id: ActivityId, lang: Lang) {
  const on = weekdayShort[lang].filter((_, d) => timetable.some((s) => s.days[d] === id));
  return on.length === 5 ? weekdayRange[lang] : on.join(" · ");
}

// Clases por semana
export function weeklyCount(id: ActivityId) {
  return timetable.reduce((n, s) => n + s.days.filter((d) => d === id).length, 0);
}
