import React, { useState } from "react";
import { InputText } from "primereact/inputtext";
import { InputNumber } from "primereact/inputnumber";
import { Dropdown } from "primereact/dropdown";
import { Button } from "primereact/button";
import "primereact/resources/themes/saga-blue/theme.css";
import "primereact/resources/primereact.min.css";
import "primeicons/primeicons.css";

const AddProducts = () => {
  const [product, setProduct] = useState({
    name: "",
    category: null,
    totalCartons: null,
    piecesPerCarton: null,
    pricePerCarton: null,
  });

  const categories = [
    { label: "Rice", value: "Rice" },
    { label: "Oil", value: "Oil" },
    { label: "Grocery", value: "Grocery" },
    { label: "Spices", value: "Spices" },
  ];

  const handleChange = (e, field) => {
    setProduct({ ...product, [field]: e.value ?? e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Product Added:", product);
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen flex justify-center items-start">
      <div className="w-full max-w-4xl bg-white p-8 rounded-2xl shadow-xl">
        <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          Add Product
        </h1>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Product Name */}
          <div className="flex flex-col">
            <label className="mb-1 text-gray-600 font-medium">Product Name</label>
            <InputText
              value={product.name}
              onChange={(e) => handleChange(e, "name")}
              placeholder="Enter Product Name"
              className="w-full border border-gray-300 rounded-lg p-3 focus:border-blue-500 focus:ring focus:ring-blue-200 transition"
            />
          </div>

          {/* Category */}
          <div className="flex flex-col">
            <label className="mb-1 text-gray-600 font-medium">Category</label>
            <Dropdown
              value={product.category}
              options={categories}
              onChange={(e) => handleChange(e, "category")}
              placeholder="Select Category"
              className="w-full border border-gray-300 rounded-lg p-2 focus:border-blue-500 focus:ring focus:ring-blue-200 transition"
            />
          </div>

          {/* Total Cartons */}
          <div className="flex flex-col">
            <label className="mb-1 text-gray-600 font-medium">Total Cartons</label>
            <InputNumber
              value={product.totalCartons}
              onValueChange={(e) => handleChange(e, "totalCartons")}
              placeholder="Total Cartons"
              className="w-full border border-gray-300 rounded-lg p-3 focus:border-blue-500 focus:ring focus:ring-blue-200 transition"
              min={0}
            />
          </div>

          {/* Pieces per Carton */}
          <div className="flex flex-col">
            <label className="mb-1 text-gray-600 font-medium">Pieces per Carton</label>
            <InputNumber
              value={product.piecesPerCarton}
              onValueChange={(e) => handleChange(e, "piecesPerCarton")}
              placeholder="Pieces per Carton"
              className="w-full border border-gray-300 rounded-lg p-3 focus:border-blue-500 focus:ring focus:ring-blue-200 transition"
              min={0}
            />
          </div>

          {/* Price per Carton */}
          <div className="flex flex-col">
            <label className="mb-1 text-gray-600 font-medium">Price per Carton</label>
            <InputNumber
              value={product.pricePerCarton}
              onValueChange={(e) => handleChange(e, "pricePerCarton")}
              placeholder="Price per Carton"
              className="w-full border border-gray-300 rounded-lg p-3 focus:border-blue-500 focus:ring focus:ring-blue-200 transition"
              min={0}
              mode="currency"
              currency="USD"
            />
          </div>

          {/* Submit Button Full Width */}
          <div className="md:col-span-2">
            <Button
              type="submit"
              label="Add Product"
              icon="pi pi-check"
              className="w-full !bg-[#6679E0] hover:from-blue-600 hover:bg-[#6176ed] text-white font-semibold py-3 rounded-lg transition"
            />
          </div>

        </form>
      </div>
    </div>
  );
};

export default AddProducts;
