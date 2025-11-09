import CatalogPageLinkCard from "./CatalogPageLinkCard";

// Local type for pages (same as above)
interface IPagesEntity {
  id: number;
  title: string;
  type: string;
  attributeSetIdentifier: string;
  attributeValues: Record<string, any>;
  depth: number;
  isSync: boolean;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  slug: string;
  pageType: string;
  parentId: number | null;
  isActive: boolean;
  description: string;
  seoTitle: string;
  seoDescription: string;
  pageUrl?: string;
}

// Mock pages
const mockPages: IPagesEntity[] = [
  {
    id: 1,
    title: "Rwandan Coffee",
    type: "forCatalogPages",
    attributeSetIdentifier: "default",
    attributeValues: {},
    depth: 1,
    isSync: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    publishedAt: new Date().toISOString(),
    slug: "rwandan-coffee",
    pageType: "catalog",
    parentId: null,
    isActive: true,
    description: "High quality Rwandan coffee beans.",
    seoTitle: "Rwandan Coffee",
    seoDescription: "Buy the best Rwandan Coffee online",
  },
  {
    id: 2,
    title: "Handmade Basket",
    type: "forCatalogPages",
    attributeSetIdentifier: "default",
    attributeValues: {},
    depth: 1,
    isSync: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    publishedAt: new Date().toISOString(),
    slug: "handmade-basket",
    pageType: "catalog",
    parentId: null,
    isActive: true,
    description: "Beautiful handmade basket from Rwanda.",
    seoTitle: "Handmade Basket",
    seoDescription: "Shop authentic Rwandan baskets online",
  },
  {
    id: 3,
    title: "Rwandan Tea Leaves",
    type: "forCatalogPages",
    attributeSetIdentifier: "default",
    attributeValues: {},
    depth: 1,
    isSync: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    publishedAt: new Date().toISOString(),
    slug: "rwandan-tea-leaves",
    pageType: "catalog",
    parentId: null,
    isActive: true,
    description: "Organic Rwandan tea leaves.",
    seoTitle: "Rwandan Tea Leaves",
    seoDescription: "Buy fresh Rwandan tea leaves online",
  },
];

function CatalogPageGrid() {
  const filteredPages = mockPages.filter(
    (page) => page.type === "forCatalogPages"
  );

  return (
    <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5 pb-12">
      {filteredPages.map((page) => (
        <CatalogPageLinkCard key={page.id} page={page} />
      ))}
    </section>
  );
}

export default CatalogPageGrid;
