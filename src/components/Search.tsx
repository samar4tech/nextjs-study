import React from "react";
import Form from "next/form";

const Search = () => {
  return (
    <div>
      <Form action="/products-db">
        <input
          name="query"
          className="border border-black-500 rounded"
          type="search"
        />
        <button className="p-3 bg-blue-500 text-white rounded" type="submit">
          Search Query
        </button>
      </Form>
    </div>
  );
};

export default Search;
