"use client";
import React from "react";
import { useFormStatus } from "react-dom";

const Submit = () => {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      className="bg-blue-600 text-white font-semibold px-6 py-3 disabled:bg-grey-200 rounded-md shadow-md hover:bg-blue-700 transition-colors"
      disabled={pending}
    >
      {pending ? "Creating" : "Create"}
    </button>
  );
};

export default Submit;
