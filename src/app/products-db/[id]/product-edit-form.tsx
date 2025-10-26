"use client";
import { submitHandler, FormState, editProduct } from "@/actions/products";
import Submit from "@/components/submit";

import { getProductByID } from "@/prisma-db";
import { useActionState } from "react";
import { Product } from "../page";

const EditProductForm = ({ product }: { product: Product }) => {
  const initialState: FormState = {
    errors: {},
  };
  const submitHandlerWithID = editProduct?.bind(null, product?.id);
  const [state, formAction, isPending] = useActionState(
    submitHandlerWithID,
    initialState
  );

  return (
    <div className="max-w-md mx-auto mt-10 bg-white p-8 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
        Edit Product
      </h2>
      <form action={formAction} className="space-y-5">
        {/* Title */}
        <div>
          <label className="block text-gray-700 font-medium mb-2">Title</label>
          <input
            name="title"
            type="text"
            defaultValue={product.title}
            placeholder="Enter Title"
            className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
          {state.errors.title && (
            <p className="text-red-500">Title is Required</p>
          )}
        </div>

        {/* Price */}
        <div>
          <label className="block text-gray-700 font-medium mb-2">Price</label>
          <input
            name="price"
            type="number"
            placeholder="Enter Price"
            className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            defaultValue={product.price}
          />
          {state.errors.price && (
            <p className="text-red-500">Price is Required</p>
          )}
        </div>

        {/* Description */}
        <div>
          <label className="block text-gray-700 font-medium mb-2">
            Description
          </label>
          <textarea
            defaultValue={product.description || ""}
            name="description"
            placeholder="Enter Description"
            className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
            rows={4}
          />
          {state.errors.description && (
            <p className="text-red-500">Description is Required</p>
          )}
        </div>

        {/* Submit Button */}
        <div className="text-center">
          <Submit />
        </div>
      </form>
    </div>
  );
};

export default EditProductForm;
