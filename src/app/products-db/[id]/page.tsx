import { submitHandler, FormState } from "@/actions/products";
import Submit from "@/components/submit";
import { getProductByID } from "@/prisma-db";
import EditProductForm from "./product-edit-form";
import { Product } from "../page";
import { notFound } from "next/navigation";

const EditProductDB = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const { id } = await params;
  const product = await getProductByID(parseInt(id));
  if (!product) {
    notFound();
  }

  return <EditProductForm product={product} />;
};

export default EditProductDB;
