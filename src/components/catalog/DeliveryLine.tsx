import { useTranslation } from "react-i18next";
import { formatDeliveryDate, toLanguage } from "@/lib/delivery";
import { useToday } from "@/hooks/useToday";

type DeliveryLineProps = {
  days: number;
  isAvailable: boolean;
  className?: string;
};

export function DeliveryLine({
  days,
  isAvailable,
  className,
}: DeliveryLineProps) {
  const { t, i18n } = useTranslation();
  const today = useToday();

  if (!isAvailable) {
    return <p className={className}>{t("product.outOfStock")}</p>;
  }

  return (
    <p className={className}>
      {t("product.delivery")}{" "}
      {today && (
        <b>{formatDeliveryDate(today, days, toLanguage(i18n.language))}</b>
      )}
    </p>
  );
}
