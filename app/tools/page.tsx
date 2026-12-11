import type { Metadata } from "next";
import { products } from "@/content/site";
import { PageTitle } from "@/components/ui";
import ProductList from "@/components/ProductList";

export const metadata: Metadata = {
  title: "Tools",
  description: "The tools George Hannah uses for productivity, creative work and coding.",
};

export default function ToolsPage() {
  return (
    <>
      <PageTitle
        title="Tools"
        intro="The software I use and recommend, for getting work done, making things and writing code."
      />
      <ProductList products={products} />
    </>
  );
}
