import { useTranslation } from "react-i18next";
import { ProductCarousel, ProductGrid } from "@/components/catalog";
import { sortProducts } from "@/components/catalog/filterProducts";
import { Container } from "@/components/layout/Container";
import { products } from "@/data/productData";
import { getDiscountPercent } from "@/lib/price";

// Подборки главной, как ленты на flip.kz. Состав считается один раз
// при загрузке модуля: данные статичны.
const collections = [
  { key: "gifts", items: products.filter((product) => product.isGift) },
  { key: "hits", items: sortProducts(products, "popular").slice(0, 10) },
  {
    key: "sale",
    items: sortProducts(
      products.filter(
        (product) =>
          (getDiscountPercent(product.price, product.oldPrice) ?? 0) >= 20,
      ),
      "discount",
    ),
  },
  { key: "new", items: products.filter((product) => product.isNew) },
] as const;

const allProducts = sortProducts(products, "popular");

function HomePage() {
  const { t } = useTranslation();

  return (
    <main>
      <h1 className="visually-hidden">{t("homePage.title")}</h1>
      <Container>
        {collections.map((collection) => (
          <ProductCarousel
            key={collection.key}
            title={t(`homePage.collections.${collection.key}`)}
            products={collection.items}
          />
        ))}
        <ProductGrid
          title={t("homePage.allProducts")}
          isTitleMuted
          products={allProducts}
        />
      </Container>
    </main>
  );
}

export default HomePage;
