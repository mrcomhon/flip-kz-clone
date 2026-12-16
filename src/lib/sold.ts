// «Продано 50+» на странице товара: точное число flip.kz не показывает,
// только ступень, до которой дошли продажи.
const STEPS = [10000, 5000, 1000, 500, 100, 50];

export function formatSold(sold: number): string {
  const step = STEPS.find((value) => sold >= value);
  return step ? `${step}+` : String(sold);
}
