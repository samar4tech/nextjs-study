"use server";
import { updateProduct, addProduct, deleteProductByID } from "@/prisma-db";
import { redirect } from "next/navigation";

export type Errors = {
  title?: string;
  price?: string;
  description?: string;
};

export type FormState = {
  errors: Errors;
};

export const submitHandler = async (
  prevState: FormState,
  formdata: FormData
) => {
  const title = formdata.get("title") as string;
  const price = formdata.get("price") as string;
  const description = formdata.get("description") as string;
  const errors: Errors = {};
  if (!title) {
    errors.title = "Title is Required";
  }
  if (!price) {
    errors.price = "Price is Required";
  }
  if (!description) {
    errors.description = "Description is Required";
  }
  if (Object.keys(errors).length > 0) {
    return { errors };
  }

  await addProduct(title, parseInt(price), description);
  redirect("/products-db");
};

export const editProduct = async (
  id: number,
  prevState: FormState,
  formdata: FormData
) => {
  const title = formdata.get("title") as string;
  const price = formdata.get("price") as string;
  const description = formdata.get("description") as string;
  const errors: Errors = {};
  if (!title) {
    errors.title = "Title is Required";
  }
  if (!price) {
    errors.price = "Price is Required";
  }
  if (!description) {
    errors.description = "Description is Required";
  }
  if (Object.keys(errors).length > 0) {
    return { errors };
  }

  await updateProduct(title, parseInt(price), description, id);
  redirect("/products-db");
};

export const removeProduct = async (id: number) => {
  await deleteProductByID(id);
  redirect("/products-db");
};
