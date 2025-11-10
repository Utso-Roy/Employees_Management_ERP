import React, { useState } from "react";
import { InputText } from "primereact/inputtext";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Dialog } from "primereact/dialog";
import { Button } from "primereact/button";
import { Dropdown } from "primereact/dropdown";

const Products = () => {
  const [globalFilter, setGlobalFilter] = useState("");
  const [products, setProducts] = useState([
    {
      id: 1,
      name: "Basmati",
      category: "চাল",
      totalCartons: 50,
      piecesPerCarton: 5,
      pricePerCarton: 600,
    },
    {
      id: 2,
      name: "Sunflower Oil",
      category: "তেল",
      totalCartons: 30,
      piecesPerCarton: 12,
      pricePerCarton: 240,
    },
    {
      id: 3,
      name: "Sugar",
      category: "মুদি",
      totalCartons: 100,
      piecesPerCarton: 10,
      pricePerCarton: 600,
    },
    {
      id: 4,
      name: "লবণ",
      category: "মুদি",
      totalCartons: 200,
      piecesPerCarton: 8,
      pricePerCarton: 160,
    },
    {
      id: 5,
      name: "Atta",
      category: "মুদি",
      totalCartons: 70,
      piecesPerCarton: 6,
      pricePerCarton: 480,
    },
    {
      id: 6,
      name: "Alve oil",
      category: "তেল",
      totalCartons: 25,
      piecesPerCarton: 4,
      pricePerCarton: 1800,
    },
    {
      id: 7,
      name: "Chocklet",
      category: "মসলা",
      totalCartons: 60,
      piecesPerCarton: 20,
      pricePerCarton: 400,
    },
  ]);

  const [showDialog, setShowDialog] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentProduct, setCurrentProduct] = useState({
    id: null,
    name: "",
    category: "",
    totalCartons: "",
    piecesPerCarton: "",
    pricePerCarton: "",
  });

  const categories = [
    { label: "চাল", value: "চাল" },
    { label: "তেল", value: "তেল" },
    { label: "মুদি", value: "মুদি" },
    { label: "মসলা", value: "মসলা" },
    { label: "ডাল", value: "ডাল" },
    { label: "অন্যান্য", value: "অন্যান্য" },
  ];

  // Add/Edit Product
  const handleSaveProduct = () => {
    if (
      !currentProduct.name ||
      !currentProduct.category ||
      !currentProduct.totalCartons ||
      !currentProduct.piecesPerCarton ||
      !currentProduct.pricePerCarton
    ) {
      alert("সব তথ্য পূরণ করুন!");
      return;
    }

    if (isEditing) {
      // Edit existing product
      setProducts(
        products.map((p) => (p.id === currentProduct.id ? currentProduct : p))
      );
      alert("পণ্য আপডেট হয়েছে!");
    } else {
      // Add new product
      const newProduct = {
        ...currentProduct,
        id: products.length + 1,
        totalCartons: parseInt(currentProduct.totalCartons),
        piecesPerCarton: parseInt(currentProduct.piecesPerCarton),
        pricePerCarton: parseInt(currentProduct.pricePerCarton),
      };
      setProducts([...products, newProduct]);
      alert("নতুন পণ্য যোগ হয়েছে!");
    }

    setShowDialog(false);
    resetForm();
  };

  // Delete Product
  const handleDeleteProduct = (productId) => {
    if (window.confirm("আপনি কি নিশ্চিত এই পণ্যটি মুছে ফেলতে চান?")) {
      setProducts(products.filter((p) => p.id !== productId));
      alert("পণ্য মুছে ফেলা হয়েছে!");
    }
  };

  // Edit Product
  const handleEditProduct = (product) => {
    setCurrentProduct(product);
    setIsEditing(true);
    setShowDialog(true);
  };

  // Reset Form
  const resetForm = () => {
    setCurrentProduct({
      id: null,
      name: "",
      category: "",
      totalCartons: "",
      piecesPerCarton: "",
      pricePerCarton: "",
    });
    setIsEditing(false);
  };

  // Open Add Dialog
  const openAddDialog = () => {
    resetForm();
    setShowDialog(true);
  };

  // Action Buttons Template
  const actionBodyTemplate = (rowData) => {
    return (
      <div className="flex gap-2">
        <Button
          icon="pi pi-pencil"
          className="p-button-rounded p-button-success p-button-sm"
          onClick={() => handleEditProduct(rowData)}
          tooltip="সম্পাদনা করুন"
        />
        <Button
          icon="pi pi-trash"
          className="p-button-rounded p-button-danger p-button-sm"
          onClick={() => handleDeleteProduct(rowData.id)}
          tooltip="মুছে ফেলুন"
        />
      </div>
    );
  };

  // Calculate total statistics
  const totalProducts = products.length;
  const totalCartons = products.reduce((sum, p) => sum + p.totalCartons, 0);
  const totalPieces = products.reduce(
    (sum, p) => sum + p.totalCartons * p.piecesPerCarton,
    0
  );
  const totalValue = products.reduce(
    (sum, p) => sum + p.totalCartons * p.pricePerCarton,
    0
  );

  return (
    <div className="p-4 bg-gray-50 min-h-screen">
      {/* Header with Add Button */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">পণ্য ব্যবস্থাপনা</h1>
          <p className="text-gray-600 mt-1">সকল পণ্যের তালিকা ও হিসাব</p>
        </div>
        <Button
          label="নতুন পণ্য যোগ করুন"
          icon="pi pi-plus"
          className="p-button-success"
          onClick={openAddDialog}
        />
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-6 rounded-lg shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm font-medium">মোট পণ্য</p>
              <p className="text-3xl font-bold mt-2">{totalProducts}</p>
            </div>
            <i className="pi pi-box text-4xl text-blue-200"></i>
          </div>
        </div>
        <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white p-6 rounded-lg shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm font-medium">মোট কার্টন</p>
              <p className="text-3xl font-bold mt-2">{totalCartons}</p>
            </div>
            <i className="pi pi-shopping-cart text-4xl text-purple-200"></i>
          </div>
        </div>
        <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-6 rounded-lg shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm font-medium">মোট পিস</p>
              <p className="text-3xl font-bold mt-2">{totalPieces}</p>
            </div>
            <i className="pi pi-th-large text-4xl text-green-200"></i>
          </div>
        </div>
        <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white p-6 rounded-lg shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-orange-100 text-sm font-medium">মোট মূল্য</p>
              <p className="text-3xl font-bold mt-2">
                ৳{totalValue.toLocaleString()}
              </p>
            </div>
            <i className="pi pi-money-bill text-4xl text-orange-200"></i>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="mb-4">
        <span className="p-input-icon-left w-full md:w-96">
          <InputText
            placeholder="পণ্য খুঁজুন..."
            value={globalFilter}
            onChange={(e) => setGlobalFilter(e.target.value)}
            className="w-full"
          />
        </span>
      </div>

      {/* Product Table */}
      <div className="bg-white rounded-xl shadow-lg">
        <DataTable
          value={products}
          paginator
          rows={10}
          rowsPerPageOptions={[5, 10, 20, 50]}
          globalFilter={globalFilter}
          emptyMessage="কোন পণ্য পাওয়া যায়নি"
          className="min-w-full"
          stripedRows
        >
          <Column
            field="id"
            header="আইডি"
            sortable
            style={{ width: "5%" }}
          ></Column>
          <Column
            field="name"
            header="পণ্যের নাম"
            sortable
            style={{ width: "15%" }}
          ></Column>
          <Column
            field="category"
            header="ক্যাটাগরি"
            sortable
            style={{ width: "10%" }}
          ></Column>
          <Column
            field="totalCartons"
            header="মোট কার্টন"
            sortable
            style={{ width: "10%" }}
          ></Column>
          <Column
            header="প্রতি কার্টনে পিস"
            field="piecesPerCarton"
            sortable
            style={{ width: "12%" }}
          ></Column>
          <Column
            header="মোট পিস"
            body={(rowData) =>
              (rowData.totalCartons * rowData.piecesPerCarton).toLocaleString()
            }
            sortable
            style={{ width: "10%" }}
          ></Column>
          <Column
            field="pricePerCarton"
            header="প্রতি কার্টনের দাম"
            body={(rowData) => `৳${rowData.pricePerCarton.toLocaleString()}`}
            sortable
            style={{ width: "12%" }}
          ></Column>
          <Column
            header="প্রতি পিসের দাম"
            body={(rowData) =>
              `৳${(rowData.pricePerCarton / rowData.piecesPerCarton).toFixed(
                2
              )}`
            }
            sortable
            style={{ width: "12%" }}
          ></Column>
          <Column
            header="মোট মূল্য"
            body={(rowData) =>
              `৳${(
                rowData.totalCartons * rowData.pricePerCarton
              ).toLocaleString()}`
            }
            sortable
            style={{ width: "12%" }}
          ></Column>
          <Column
            header="অ্যাকশন"
            body={actionBodyTemplate}
            style={{ width: "8%" }}
          ></Column>
        </DataTable>
      </div>

      {/* Add/Edit Product Dialog */}
      <Dialog
        header={isEditing ? "পণ্য সম্পাদনা করুন" : "নতুন পণ্য যোগ করুন"}
        visible={showDialog}
        style={{ width: "500px" }}
        onHide={() => {
          setShowDialog(false);
          resetForm();
        }}
        footer={
          <div>
            <Button
              label="বাতিল"
              icon="pi pi-times"
              onClick={() => {
                setShowDialog(false);
                resetForm();
              }}
              className="p-button-text"
            />
            <Button
              label={isEditing ? "আপডেট করুন" : "সংরক্ষণ করুন"}
              icon="pi pi-check"
              onClick={handleSaveProduct}
              className="p-button-success"
            />
          </div>
        }
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              পণ্যের নাম *
            </label>
            <InputText
              value={currentProduct.name}
              onChange={(e) =>
                setCurrentProduct({ ...currentProduct, name: e.target.value })
              }
              placeholder="পণ্যের নাম"
              className="w-full"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              ক্যাটাগরি *
            </label>
            <Dropdown
              value={currentProduct.category}
              onChange={(e) =>
                setCurrentProduct({ ...currentProduct, category: e.value })
              }
              options={categories}
              placeholder="ক্যাটাগরি নির্বাচন করুন"
              className="w-full"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                মোট কার্টন *
              </label>
              <InputText
                type="number"
                value={currentProduct.totalCartons}
                onChange={(e) =>
                  setCurrentProduct({
                    ...currentProduct,
                    totalCartons: e.target.value,
                  })
                }
                placeholder="কার্টন সংখ্যা"
                className="w-full"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                প্রতি কার্টনে পিস *
              </label>
              <InputText
                type="number"
                value={currentProduct.piecesPerCarton}
                onChange={(e) =>
                  setCurrentProduct({
                    ...currentProduct,
                    piecesPerCarton: e.target.value,
                  })
                }
                placeholder="কার্টনে পিস সংখ্যা"
                className="w-full"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              প্রতি কার্টনের দাম (৳) *
            </label>
            <InputText
              type="number"
              value={currentProduct.pricePerCarton}
              onChange={(e) =>
                setCurrentProduct({
                  ...currentProduct,
                  pricePerCarton: e.target.value,
                })
              }
              placeholder="কার্টনের দাম (৳)"
              className="w-full"
            />
          </div>

          {/* Preview */}
          {currentProduct.totalCartons &&
            currentProduct.piecesPerCarton &&
            currentProduct.pricePerCarton && (
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <h4 className="font-semibold text-blue-800 mb-2">
                  হিসাব পূর্বরূপ:
                </h4>
                <div className="space-y-1 text-sm">
                  <p>
                    মোট পিস:{" "}
                    <span className="font-bold">
                      {currentProduct.totalCartons *
                        currentProduct.piecesPerCarton}
                    </span>
                  </p>
                  <p>
                    প্রতি পিসের দাম:{" "}
                    <span className="font-bold">
                      ৳
                      {(
                        currentProduct.pricePerCarton /
                        currentProduct.piecesPerCarton
                      ).toFixed(2)}
                    </span>
                  </p>
                  <p>
                    মোট মূল্য:{" "}
                    <span className="font-bold text-green-600">
                      ৳
                      {(
                        currentProduct.totalCartons *
                        currentProduct.pricePerCarton
                      ).toLocaleString()}
                    </span>
                  </p>
                </div>
              </div>
            )}
        </div>
      </Dialog>
    </div>
  );
};

export default Products;
