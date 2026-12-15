import { isCategoryKey } from "@/data/categories";
import { filterProducts, isSortKey } from "@/components/catalog/filterProducts";

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const category = params.get("category") ?? "";
  const sort = params.get("sort") ?? "";

  return Response.json(
    filterProducts({
      search: params.get("search") ?? "",
      category: isCategoryKey(category) ? category : undefined,
      sort: isSortKey(sort) ? sort : undefined,
    }),
  );
}
