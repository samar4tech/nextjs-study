"use client";
import Link from "next/link";
import { useOptimistic } from "react";
import { Product } from "./page";
import { deleteProductByID } from "@/prisma-db";
import { removeProduct } from "@/actions/products";

//products ui page which directly
// communicate with database without using any endpoint (apis)
const ProductsUI = ({ productsList }: { productsList: Product[] }) => {
  const [optimisticProducts, setOptimisticProducts] = useOptimistic(
    productsList,
    (currProducts, productId: number) => {
      return currProducts.filter((elem) => elem.id !== productId);
    }
  );

  const handleDelete = async (id: number) => {
    setOptimisticProducts(id);

    await removeProduct(id);
  };

  return (
    <div className="p-5">
      <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {optimisticProducts.map((elem) => (
          <li
            key={elem.id}
            className="bg-red-200 shadow-md rounded-lg p-5 hover:shadow-lg transition-shadow"
          >
            <h2 className="text-lg font-semibold mb-2">Name: {elem.title}</h2>
            <p className="text-gray-600 mb-2">
              Description: {elem.description}
            </p>
            <p className="text-gray-800 font-bold">Price: ${elem.price}</p>
            <Link
              className="bg-green-800 text-white p-2 rounded"
              href={`/products-db/${elem.id}`}
            >
              Edit
            </Link>
            <form action={handleDelete.bind(null, elem.id)}>
              <button
                type="submit"
                className="bg-red-500 text-white p-2 rounded"
              >
                Delete
              </button>
            </form>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProductsUI;
