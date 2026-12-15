import { useSyncExternalStore } from "react";

// Сегодняшняя дата только в браузере. Главная собирается заранее, поэтому
// дата со сборки устарела бы уже на следующий день. На сервере хук отдаёт
// null, и строка с датой появляется после гидратации без расхождения разметки.
const subscribe = () => () => {};

function getTodayKey() {
  const now = new Date();
  return `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
}

const getServerKey = () => null;

export function useToday(): Date | null {
  const key = useSyncExternalStore(subscribe, getTodayKey, getServerKey);

  if (!key) {
    return null;
  }

  const [year, month, day] = key.split("-").map(Number);
  return new Date(year, month - 1, day);
}
