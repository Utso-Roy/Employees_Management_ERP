import React, { useState } from "react";
import { InputText } from "primereact/inputtext";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import "primereact/resources/themes/saga-blue/theme.css";
import "primereact/resources/primereact.min.css";
import "primeicons/primeicons.css";

const Products = () => {
  const [globalFilter, setGlobalFilter] = useState("");

  const dummyProducts = [
    { id: 1, name: "Basmati Rice", category: "Rice", totalCartons: 50, piecesPerCarton: 5, pricePerCarton: 600 },
    { id: 2, name: "Sunflower Oil", category: "Oil", totalCartons: 30, piecesPerCarton: 12, pricePerCarton: 240 },
    { id: 3, name: "Sugar", category: "Grocery", totalCartons: 100, piecesPerCarton: 10, pricePerCarton: 600 },
    { id: 4, name: "Salt", category: "Grocery", totalCartons: 200, piecesPerCarton: 8, pricePerCarton: 160 },
    { id: 5, name: "Wheat Flour", category: "Grocery", totalCartons: 70, piecesPerCarton: 6, pricePerCarton: 480 },
    { id: 6, name: "Olive Oil", category: "Oil", totalCartons: 25, piecesPerCarton: 4, pricePerCarton: 1800 },
    { id: 7, name: "Chili Powder", category: "Spices", totalCartons: 60, piecesPerCarton: 20, pricePerCarton: 400 },
  ];

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold text-gray-700 mb-4">Products</h1>

      {/* Search */}
      <div className="mb-4">
        <span className="p-input-icon-left w-full">
          <InputText
            placeholder="Search Products..."
            value={globalFilter}
            onChange={(e) => setGlobalFilter(e.target.value)}
            className="w-full"
          />
        </span>
      </div>

      {/* Product Table */}
      <div className="bg-white p-4 rounded-xl shadow">
        <DataTable
          value={dummyProducts}
          paginator
          rows={5}
          rowsPerPageOptions={[5, 10, 20]}
          globalFilter={globalFilter}
          header="Product Inventory with Price & Pieces"
          className="min-w-full"
        >
          <Column field="id" header="ID" sortable></Column>
          <Column field="name" header="Name" sortable></Column>
          <Column field="category" header="Category" sortable></Column>
          <Column field="totalCartons" header="Total Cartons" sortable></Column>
          <Column
            header="Pieces per Carton"
            field="piecesPerCarton"
            sortable
          ></Column>
          <Column
            header="Total Pieces"
            body={(rowData) => rowData.totalCartons * rowData.piecesPerCarton}
            sortable
          ></Column>
          <Column
            field="pricePerCarton"
            header="Price per Carton"
            body={(rowData) => `$${rowData.pricePerCarton}`}
            sortable
          ></Column>
          <Column
            header="Price per Piece"
            body={(rowData) => `$${(rowData.pricePerCarton / rowData.piecesPerCarton).toFixed(2)}`}
            sortable
          ></Column>
          <Column
            header="Total Price"
            body={(rowData) => `$${rowData.totalCartons * rowData.pricePerCarton}`}
            sortable
          ></Column>
        </DataTable>
      </div>
    </div>
  );
};

export default Products;
