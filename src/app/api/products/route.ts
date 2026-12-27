import {
  filterProducts,
  getFacets,
  parseProductQuery,
} from "@/components/catalog/filterProducts";

export async function GET(request: Request) {
  const query = parseProductQuery(new URL(request.url).searchParams);

  return Response.json({
    items: filterProducts(query),
    facets: getFacets(query),
  });
}
