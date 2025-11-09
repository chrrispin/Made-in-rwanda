import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

// Local type for pages (matches mock data)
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
  pageUrl?: string; // optional, for link
}

interface CatalogPageLinkCardProps {
  page: IPagesEntity;
}

const CatalogPageLinkCard: React.FC<CatalogPageLinkCardProps> = ({ page }) => {
  return (
    <Link href={`/detail/${page.slug}`}>
      <Card className="border-none shadow-none rounded-[8px] bg-[#F8F8F8]">
        <CardHeader className="p-5 flex-row justify-between space-y-0">
          <CardTitle className="font-bold text-base text-[#222222]">
            {page.title}
          </CardTitle>
          <ArrowRight className="w-5 h-5" />
        </CardHeader>
        <CardContent className="flex flex-col gap-2.5">
          <p className="text-sm text-gray-600">{page.description}</p>
          <span className="text-xs text-gray-400 mt-2 block">Slug: {page.slug}</span>
        </CardContent>
      </Card>
    </Link>
  );
};

export default CatalogPageLinkCard;
