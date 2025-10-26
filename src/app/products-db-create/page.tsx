import { addProduct } from "@/prisma-db";
import { redirect } from "next/navigation";

const CreateProductDB = async () => {
  const submitHandler = async (formdata: FormData) => {
    "use server";
    const title = formdata.get("title") as string;
    const price = formdata.get("price") as string;
    const description = formdata.get("description") as string;

    await addProduct(title, parseInt(price), description);
    redirect("/products-db");
  };
  return (
    <div className="max-w-md mx-auto mt-10 bg-white p-8 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
        Add New Product
      </h2>
      <form action={submitHandler} className="space-y-5">
        {/* Title */}
        <div>
          <label className="block text-gray-700 font-medium mb-2">Title</label>
          <input
            name="title"
            type="text"
            placeholder="Enter Title"
            className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        {/* Price */}
        <div>
          <label className="block text-gray-700 font-medium mb-2">Price</label>
          <input
            name="price"
            type="number"
            placeholder="Enter Price"
            className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-gray-700 font-medium mb-2">
            Description
          </label>
          <textarea
            name="description"
            placeholder="Enter Description"
            className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
            rows={4}
          />
        </div>

        {/* Submit Button */}
        <div className="text-center">
          <button
            type="submit"
            className="bg-blue-600 text-white font-semibold px-6 py-3 rounded-md shadow-md hover:bg-blue-700 transition-colors"
          >
            Add Product
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateProductDB;
