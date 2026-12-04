import { Boxes, Check, Layers3, Package, Pencil, Plus, Trash2, Wallet, X } from "lucide-react";
import { MetricCard, PageHeader, TableRegion } from "../../Components/Presentation";
import { toast } from "react-toastify";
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

  const [formError, setFormError] = useState("");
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
      setFormError("সব তথ্য পূরণ করুন!");
      return;
    }

    if (isEditing) {
      setProducts(
        products.map((p) => (p.id === currentProduct.id ? currentProduct : p))
      );
      toast.success("পণ্য আপডেট হয়েছে!");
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
      toast.success("নতুন পণ্য যোগ হয়েছে!");
    }

    setShowDialog(false);
    resetForm();
  };

  const handleDeleteProduct = (productId) => {
    if (window.confirm("আপনি কি নিশ্চিত এই পণ্যটি মুছে ফেলতে চান?")) {
      setProducts(products.filter((p) => p.id !== productId));
      toast.success("পণ্য মুছে ফেলা হয়েছে!");
    }
  };

  // Edit Product
  const handleEditProduct = (product) => {
    setFormError("");
    setCurrentProduct(product);
    setIsEditing(true);
    setShowDialog(true);
  };

  // Reset Form
  const resetForm = () => {
    setFormError("");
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

  const closeDialog = () => {
    setShowDialog(false);
    resetForm();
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
          icon={<Pencil size={16} aria-hidden="true" />}
          className="button secondary"
          onClick={() => handleEditProduct(rowData)}
          aria-label="পণ্য সম্পাদনা করুন" title="সম্পাদনা করুন"
        />
        <Button
          icon={<Trash2 size={16} aria-hidden="true" />}
          className="button danger"
          onClick={() => handleDeleteProduct(rowData.id)}
          aria-label="পণ্য মুছে ফেলুন" title="মুছে ফেলুন"
        />
      </div>
    );
  };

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
    <div lang="bn">
      <PageHeader title="পণ্য ব্যবস্থাপনা" description="সকল পণ্যের তালিকা ও হিসাব" actions={
        <Button className="button" label="নতুন পণ্য যোগ করুন" icon={<Plus size={16} aria-hidden="true" />} onClick={openAddDialog} />
      } />
      <div className="metrics-grid">
        <MetricCard label="মোট পণ্য" value={totalProducts} icon={<Package />} />
        <MetricCard label="মোট কার্টন" value={totalCartons} icon={<Boxes />} />
        <MetricCard label="মোট পিস" value={totalPieces} icon={<Layers3 />} />
        <MetricCard label="মোট মূল্য" value={"৳" + totalValue.toLocaleString()} icon={<Wallet />} />
      </div>

      {/* Search Bar */}
      <div className="table-toolbar">
        <h2 className="section-heading">পণ্যের তালিকা</h2>
        <span className="w-full sm:w-80">
          <InputText
            aria-label="পণ্য খুঁজুন" placeholder="পণ্য খুঁজুন…"
            value={globalFilter}
            onChange={(e) => setGlobalFilter(e.target.value)}
            className="field w-full"
          />
        </span>
      </div>

      {/* Product Table */}
      <div className="panel">
        <TableRegion label="পণ্যের তালিকা">
          <DataTable tableStyle={{ minWidth: "900px" }}
            value={products}
            paginator
            paginatorTemplate="PrevPageLink PageLinks NextPageLink RowsPerPageDropdown"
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
              field="totalCartons" className="numeric"
              header="মোট কার্টন"
              sortable
              style={{ width: "10%" }}
            ></Column>
            <Column
              header="প্রতি কার্টনে পিস" className="numeric"
              field="piecesPerCarton"
              sortable
              style={{ width: "12%" }}
            ></Column>
            <Column
              header="মোট পিস" className="numeric"
              body={(rowData) =>
                (rowData.totalCartons * rowData.piecesPerCarton).toLocaleString()
              }
              sortable
              style={{ width: "10%" }}
            ></Column>
            <Column
              field="pricePerCarton" className="numeric"
              header="প্রতি কার্টনের দাম"
              body={(rowData) => `৳${rowData.pricePerCarton.toLocaleString()}`}
              sortable
              style={{ width: "12%" }}
            ></Column>
            <Column
              header="প্রতি পিসের দাম" className="numeric"
              body={(rowData) =>
                `৳${(rowData.pricePerCarton / rowData.piecesPerCarton).toFixed(
                  2
                )}`
              }
              sortable
              style={{ width: "12%" }}
            ></Column>
            <Column
              header="মোট মূল্য" className="numeric"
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
              className="table-actions"
              body={actionBodyTemplate}
              style={{ width: "8%" }}
            ></Column>
          </DataTable>
        </TableRegion>
      </div>

      {/* Add/Edit Product Dialog */}
      <Dialog
        header={isEditing ? "পণ্য সম্পাদনা করুন" : "নতুন পণ্য যোগ করুন"}
        visible={showDialog}
        className="workflow-dialog" lang="bn" modal blockScroll style={{ width: "35rem" }}
        onHide={closeDialog}
        footer={
          <div className="dialog-actions">
            <Button
              label="বাতিল"
              icon={<X size={16} aria-hidden="true" />}
              type="button"
              onClick={closeDialog}
              className="button secondary"
            />
            <Button
              label={isEditing ? "আপডেট করুন" : "সংরক্ষণ করুন"}
              icon={<Check size={16} aria-hidden="true" />}
              type="submit"
              form="product-form"
              className="button"
            />
          </div>
        }
      >
        <form id="product-form" className="space-y-4" noValidate onSubmit={(event) => { event.preventDefault(); handleSaveProduct(); }}>
          {formError && <p className="form-error" role="alert">{formError}</p>}
          <div className="form-field">
            <label htmlFor="product-name">
              পণ্যের নাম *
            </label>
            <InputText id="product-name"
              value={currentProduct.name}
              onChange={(e) =>
                setCurrentProduct({ ...currentProduct, name: e.target.value })
              }
              placeholder="পণ্যের নাম"
              className="w-full"
            />
          </div>

          <div className="form-field">
            <label htmlFor="product-category">
              ক্যাটাগরি *
            </label>
            <Dropdown inputId="product-category"
              value={currentProduct.category}
              onChange={(e) =>
                setCurrentProduct({ ...currentProduct, category: e.value })
              }
              options={categories}
              placeholder="ক্যাটাগরি নির্বাচন করুন"
              className="w-full"
            />
          </div>

          <div className="field-grid">
            <div className="form-field">
              <label htmlFor="product-cartons">
                মোট কার্টন *
              </label>
              <InputText id="product-cartons"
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

            <div className="form-field">
              <label htmlFor="product-pieces">
                প্রতি কার্টনে পিস *
              </label>
              <InputText id="product-pieces"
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

          <div className="form-field">
            <label htmlFor="product-price">
              প্রতি কার্টনের দাম (৳) *
            </label>
            <InputText id="product-price"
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
        </form>
      </Dialog>
    </div>
  );
};

export default Products;
