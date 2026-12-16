import { TbStar, TbStarFilled } from "react-icons/tb";
import styles from "./Stars.module.scss";

type StarsProps = {
  rating: number;
};

// Пять звёзд как на странице товара flip.kz. Число рядом читает
// скринридер, сами звёзды скрыты от него.
export function Stars({ rating }: StarsProps) {
  const filled = Math.round(rating);

  return (
    <span className={styles.stars} aria-hidden="true">
      {[1, 2, 3, 4, 5].map((star) =>
        star <= filled ? (
          <TbStarFilled key={star} className={styles.filled} />
        ) : (
          <TbStar key={star} className={styles.empty} />
        ),
      )}
    </span>
  );
}
