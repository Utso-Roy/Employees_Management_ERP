// src/pages/Dashboard/AddProducts.jsx
import { ShoppingCart, Tag, List, Box, Copy, Banknote, CircleCheck, Info } from 'lucide-react';
import React, { useState } from "react";
import { InputText } from "primereact/inputtext";
import { InputNumber } from "primereact/inputnumber";
import { Dropdown } from "primereact/dropdown";
import { Button } from "primereact/button";
const AddProducts = () => {
  const [product, setProduct] = useState({
    name: "",
    category: null,
    totalCartons: null,
    piecesPerCarton: null,
    pricePerCarton: null,
  });

  const categories = [
    { label: "চাল", value: "Rice" },
    { label: "তেল", value: "Oil" },
    { label: "মুদি", value: "Grocery" },
    { label: "মশলা", value: "Spices" },
  ];

  const handleChange = (e, field) => {
    setProduct({ ...product, [field]: e.value ?? e.target.value });
  };

  const handleSubmit = () => {
    console.log("পণ্য যোগ করা হয়েছে:", product);
    alert("পণ্য সফলভাবে যোগ করা হয়েছে!");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br noto-sans from-blue-50 via-indigo-50 to-purple-50 p-6 flex justify-center items-start">
      <div className="w-full max-w-4xl bg-white p-8 rounded-3xl shadow-2xl border border-gray-100">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-block p-3 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl mb-4">
            <ShoppingCart className="text-white text-4xl inline-block" aria-hidden="true" />
          </div>
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            পণ্য যোগ করুন
          </h1>
          <p className="text-gray-500">নতুন পণ্যের তথ্য পূরণ করুন</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Product Name */}
          <div className="flex flex-col">
            <label className="mb-2 text-gray-700 font-semibold flex items-center">
              <Tag className="mr-2 text-blue-500 inline-block" aria-hidden="true" />
              পণ্যের নাম
            </label>
            <InputText
              value={product.name}
              onChange={(e) => handleChange(e, "name")}
              placeholder="পণ্যের নাম লিখুন"
              className="w-full border-2 border-gray-200 rounded-xl p-3 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all"
            />
          </div>

          {/* Category */}
          <div className="flex flex-col">
            <label className="mb-2 text-gray-700 font-semibold flex items-center">
              <List className="mr-2 text-blue-500 inline-block" aria-hidden="true" />
              ক্যাটাগরি
            </label>
            <Dropdown
              value={product.category}
              options={categories}
              onChange={(e) => handleChange(e, "category")}
              placeholder="ক্যাটাগরি নির্বাচন করুন"
              className="w-full border-2 border-gray-200 rounded-xl focus:border-blue-500 transition-all"
            />
          </div>

          {/* Total Cartons */}
          <div className="flex flex-col">
            <label className="mb-2 text-gray-700 font-semibold flex items-center">
              <Box className="mr-2 text-blue-500 inline-block" aria-hidden="true" />
              মোট কার্টন
            </label>
            <InputNumber
              value={product.totalCartons}
              onValueChange={(e) => handleChange(e, "totalCartons")}
              placeholder="মোট কার্টন সংখ্যা"
              className="w-full    focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all"
              min={0}
            />
          </div>

          {/* Pieces per Carton */}
          <div className="flex flex-col">
            <label className="mb-2 text-gray-700 font-semibold flex items-center">
              <Copy className="mr-2 text-blue-500 inline-block" aria-hidden="true" />
              প্রতি কার্টনে পিস
            </label>
            <InputNumber
              value={product.piecesPerCarton}
              onValueChange={(e) => handleChange(e, "piecesPerCarton")}
              placeholder="প্রতি কার্টনে পিস সংখ্যা"
              className="w-full  focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all"
              min={0}
            />
          </div>

          {/* Price per Carton */}
          <div className="flex flex-col md:col-span-2">
            <label className="mb-2 text-gray-700 font-semibold flex items-center">
              <Banknote className="mr-2 text-blue-500 inline-block" aria-hidden="true" />
              প্রতি কার্টনের মূল্য
            </label>
            <InputNumber
              value={product.pricePerCarton}
              onValueChange={(e) => handleChange(e, "pricePerCarton")}
              placeholder="প্রতি কার্টনের মূল্য"
              className="w-full focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all"
              min={0}
              mode="currency"
              currency="BDT"
              locale="bn-BD"
            />
          </div>

          {/* Submit Button */}
          <div className="md:col-span-2 mt-4">
            <Button
              onClick={handleSubmit}
              label="পণ্য যোগ করুন"
              icon={<CircleCheck size={16} aria-hidden="true" />}
              className="w-full !bg-[#6679e0] hover:!from-blue-600 hover:!to-indigo-700 text-white font-bold py-4 rounded-xl transition-all transform hover:scale-[1.02] shadow-lg hover:shadow-xl"
            />
          </div>

        </div>

        {/* Summary Card */}
        {product.totalCartons && product.piecesPerCarton && (
          <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border-2 border-blue-200">
            <p className="text-gray-700 font-semibold text-center">
              <Info className="mr-2 text-blue-500 inline-block" aria-hidden="true" />
              মোট পিস: <span className="text-blue-600 text-xl">{product.totalCartons * product.piecesPerCarton}</span>
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AddProducts;