import { PrismaClient } from "./generated/prisma";
import { title } from "process";
const prisma = new PrismaClient();

const seedProducts = async () => {
  const count = await prisma.product.count();
  if (count === 0) {
    await prisma.product.createMany({
      data: [
        { title: "product 1", price: 500, description: "D1" },
        { title: "product 2", price: 500, description: "D2" },
        { title: "product 3", price: 500, description: "D3" },
      ],
    });
  }
};

seedProducts();

//CRUD OPERATION

//GET All Products from Database
export async function getProducts(query?: string) {
  await new Promise((resolve) => setTimeout(resolve, 1500));
  if (query) {
    return prisma.product.findMany({
      where: {
        OR: [
          { title: { contains: query } },
          { description: { contains: query } },
        ],
      },
    });
  }
  return prisma.product.findMany();
}

//get Single Product By ID
export async function getProductByID(id: number) {
  await new Promise((resolve) => setTimeout(resolve, 1500));
  return prisma.product.findUnique({
    where: { id },
  });
}

//Add Product in Database

export async function addProduct(
  title: string,
  price: number,
  description: string
) {
  await new Promise((resolve) => setTimeout(resolve, 1500));
  return prisma.product.create({
    data: { title, price, description },
  });
}

//Update Product by ID in Database
export async function updateProduct(
  title: string,
  price: number,
  description: string,
  id: number
) {
  await new Promise((resolve) => setTimeout(resolve, 1500));
  return prisma.product.update({
    where: { id },
    data: { title, price, description },
  });
}

//Delete Product by ID in Database
export async function deleteProductByID(id: number) {
  await new Promise((resolve) => setTimeout(resolve, 1500));
  return prisma.product.delete({
    where: { id },
  });
}
