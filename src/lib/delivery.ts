// Дата доставки в строке карточки: «во вторник, 15 декабря» для ближайшей
// недели и «23 декабря» для дальних дат, как на flip.kz.
export type Language = "ru" | "kk";

const MONTHS: Record<Language, string[]> = {
  ru: [
    "января",
    "февраля",
    "марта",
    "апреля",
    "мая",
    "июня",
    "июля",
    "августа",
    "сентября",
    "октября",
    "ноября",
    "декабря",
  ],
  kk: [
    "қаңтар",
    "ақпан",
    "наурыз",
    "сәуір",
    "мамыр",
    "маусым",
    "шілде",
    "тамыз",
    "қыркүйек",
    "қазан",
    "қараша",
    "желтоқсан",
  ],
};

// Индекс — Date.getDay(): 0 — воскресенье.
const WEEKDAYS: Record<Language, string[]> = {
  ru: [
    "в воскресенье",
    "в понедельник",
    "во вторник",
    "в среду",
    "в четверг",
    "в пятницу",
    "в субботу",
  ],
  kk: [
    "жексенбі",
    "дүйсенбі",
    "сейсенбі",
    "сәрсенбі",
    "бейсенбі",
    "жұма",
    "сенбі",
  ],
};

const NEAR_DAYS = 6;

export function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

export function formatDeliveryDate(
  today: Date,
  days: number,
  language: Language,
): string {
  const date = addDays(today, days);
  const dayAndMonth = `${date.getDate()} ${MONTHS[language][date.getMonth()]}`;

  if (days > NEAR_DAYS) {
    return dayAndMonth;
  }

  const weekday = WEEKDAYS[language][date.getDay()];

  return language === "ru"
    ? `${weekday}, ${dayAndMonth}`
    : `${dayAndMonth}, ${weekday}`;
}

export function toLanguage(value: string | undefined): Language {
  return value === "kk" ? "kk" : "ru";
}
