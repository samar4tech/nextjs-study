import { removeProduct } from "@/actions/products";
import { getProducts } from "@/prisma-db";
import Link from "next/link";
import ProductsUI from "./products-detail";
export type Product = {
  id: number;
  title: string;
  price: number;
  description: string | null;
};

//products ui page which directly
// communicate with database without using any endpoint (apis)
const productsUIPagedb = async ({
  searchParams,
}: {
  searchParams: Promise<{ query?: string }>;
}) => {
  const { query } = await searchParams;
  const productsList: Product[] = await getProducts(query);
  return <ProductsUI productsList={productsList} />;
};

export default productsUIPagedb;
