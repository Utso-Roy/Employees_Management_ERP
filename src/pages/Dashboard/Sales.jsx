import React, { useState, useRef } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Dropdown } from "primereact/dropdown";
import { Toolbar } from "primereact/toolbar";
import { Toast } from "primereact/toast";
import { FilterMatchMode } from "primereact/api";

import { ShoppingCart, Plus, Download } from "lucide-react";

const INITIAL_DATA = [
  {
    id: "SL-1001",
    customer: "আলম স্টোর",
    product: "চাল ২৫কেজি",
    qty: 40,
    price: 400,
    total: 16000,
    status: "পরিশোধিত",
  },
];

const PRODUCTS = ["চাল ২৫কেজি", "চিনি ১কেজি"];

const STATUS_OPTS = [
  { label: "পরিশোধিত", value: "পরিশোধিত" },
  { label: "বাকি", value: "বাকি" },
];

const fmt = (n) => `৳${Number(n).toLocaleString()}`;

export default function Sales() {
  const toast = useRef(null);
  const dt = useRef(null);

  const [data, setData] = useState(INITIAL_DATA);
  const [globalFilter, setGlobalFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState(null);

  const [filters, setFilters] = useState({
    global: { value: null, matchMode: FilterMatchMode.CONTAINS },
    status: { value: null, matchMode: FilterMatchMode.EQUALS },
  });

  const [form, setForm] = useState({
    customer: "",
    product: PRODUCTS[0],
    qty: "",
    price: "",
  });

  const autoTotal =
    (parseFloat(form.qty) || 0) * (parseFloat(form.price) || 0);

  const onSave = () => {
    if (!form.customer || !form.qty || !form.price) {
      toast.current.show({
        severity: "error",
        summary: "ত্রুটি",
        detail: "সব তথ্য পূরণ করুন",
      });
      return;
    }

    const newItem = {
      id: `SL-${Date.now()}`, // ✅ unique id
      customer: form.customer,
      product: form.product,
      qty: +form.qty,
      price: +form.price,
      total: autoTotal,
      status: "বাকি",
    };

    setData((prev) => [newItem, ...prev]); // ✅ safe update

    setForm({
      customer: "",
      product: PRODUCTS[0],
      qty: "",
      price: "",
    });

    toast.current.show({
      severity: "success",
      summary: "সফল",
      detail: "নতুন বিক্রয় যুক্ত হয়েছে",
    });
  };

  return (
    <div className="min-h-screen bg-[#f2f2f2] p-6">
      <Toast ref={toast} />

      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-3">
          <ShoppingCart className="text-blue-500" />
          <h1 className="text-xl font-bold">বিক্রয় ব্যবস্থাপনা</h1>
        </div>

        <button
          onClick={() => dt.current.exportCSV()}
          className="flex items-center gap-2 bg-white border px-4 py-2 rounded-lg shadow hover:bg-gray-100"
        >
          <Download size={16} /> রিপোর্ট ডাউনলোড
        </button>
      </div>

      {/* Form */}
      <div className="bg-white p-5 rounded-xl shadow mb-6 grid grid-cols-4 gap-4">
        <input
          className="border p-2 rounded"
          placeholder="গ্রাহকের নাম"
          value={form.customer}
          onChange={(e) =>
            setForm({ ...form, customer: e.target.value })
          }
        />

        <Dropdown
          value={form.product}
          options={PRODUCTS.map((p) => ({ label: p, value: p }))}
          onChange={(e) =>
            setForm({ ...form, product: e.value })
          }
        />

        <input
          type="number"
          className="border p-2 rounded"
          placeholder="পরিমাণ"
          value={form.qty}
          onChange={(e) =>
            setForm({ ...form, qty: e.target.value })
          }
        />

        <input
          type="number"
          className="border p-2 rounded"
          placeholder="মূল্য"
          value={form.price}
          onChange={(e) =>
            setForm({ ...form, price: e.target.value })
          }
        />

        <div className="col-span-4 flex justify-between items-center">
          <div className="font-bold text-green-600">
            মোট: {fmt(autoTotal)}
          </div>

          <button
            onClick={onSave}
            className="flex items-center gap-2 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
          >
            <Plus size={16} /> বিক্রয় যোগ করুন
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow">
        <Toolbar
          left={<span className="font-semibold">লেনদেনের তালিকা</span>}
          right={
            <div className="flex gap-3">
              <input
                className="border px-3 py-1 rounded"
                placeholder="খুঁজুন..."
                value={globalFilter}
                onChange={(e) => {
                  setGlobalFilter(e.target.value);
                  setFilters({
                    ...filters,
                    global: {
                      value: e.target.value,
                      matchMode: FilterMatchMode.CONTAINS,
                    },
                  });
                }}
              />

              <Dropdown
                value={statusFilter}
                options={STATUS_OPTS}
                onChange={(e) => {
                  setStatusFilter(e.value);
                  setFilters({
                    ...filters,
                    status: {
                      value: e.value,
                      matchMode: FilterMatchMode.EQUALS,
                    },
                  });
                }}
                placeholder="স্ট্যাটাস"
              />
            </div>
          }
        />

        <DataTable
          ref={dt}
          value={data}
          paginator
          rows={5}
          filters={filters}
          globalFilterFields={["customer", "product", "id"]}
        >
          <Column field="id" header="আইডি" />
          <Column field="customer" header="গ্রাহক" />
          <Column field="product" header="পণ্য" />
          <Column field="qty" header="পরিমাণ" />
          <Column field="price" header="মূল্য" />
          <Column
            field="total"
            header="মোট"
            body={(row) => (
              <span className="font-bold text-green-600">
                {fmt(row.total)}
              </span>
            )}
          />
          <Column
            field="status"
            header="স্ট্যাটাস"
            body={(row) => (
              <span
                className={`px-2 py-1 rounded text-xs ${
                  row.status === "পরিশোধিত"
                    ? "bg-green-100 text-green-600"
                    : "bg-yellow-100 text-yellow-600"
                }`}
              >
                {row.status}
              </span>
            )}
          />
        </DataTable>
      </div>
    </div>
  );
}