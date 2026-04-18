import React, { useState, useRef } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Dropdown } from "primereact/dropdown";
import { Toast } from "primereact/toast";

import { RotateCcw, Plus } from "lucide-react";

const PRODUCTS = ["চাল ২৫কেজি", "চিনি ১কেজি"];

const fmt = (n) => `৳${Number(n).toLocaleString()}`;

const Returns = () => {
  const toast = useRef(null);

  const [data, setData] = useState([]);

  const [form, setForm] = useState({
    customer: "",
    product: PRODUCTS[0],
    qty: "",
    price: "",
  });

  const total =
    (parseFloat(form.qty) || 0) * (parseFloat(form.price) || 0);

  const handleAdd = () => {
    if (!form.customer || !form.qty || !form.price) {
      toast.current.show({
        severity: "error",
        summary: "ত্রুটি",
        detail: "সব তথ্য পূরণ করুন",
      });
      return;
    }

    const newReturn = {
      id: `RT-${Date.now()}`,
      customer: form.customer,
      product: form.product,
      qty: +form.qty,
      price: +form.price,
      total,
      date: new Date().toLocaleDateString("bn-BD"),
    };

    setData((prev) => [newReturn, ...prev]);

    setForm({
      customer: "",
      product: PRODUCTS[0],
      qty: "",
      price: "",
    });

    toast.current.show({
      severity: "success",
      summary: "সফল",
      detail: "রিটার্ন যোগ হয়েছে",
    });
  };

  return (
    <div className="min-h-screen bg-[#f2f2f2] p-6">
      <Toast ref={toast} />

      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <RotateCcw className="text-red-500" />
        <h1 className="text-xl font-bold">পণ্য রিটার্ন ব্যবস্থাপনা</h1>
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
          <div className="font-bold text-red-600">
            রিটার্ন মোট: {fmt(total)}
          </div>

          <button
            onClick={handleAdd}
            className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
          >
            <Plus size={16} /> রিটার্ন যোগ করুন
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow">
        <DataTable value={data} paginator rows={5}>
          <Column field="id" header="রিটার্ন আইডি" />
          <Column field="customer" header="গ্রাহক" />
          <Column field="product" header="পণ্য" />
          <Column field="qty" header="পরিমাণ" />
          <Column field="price" header="মূল্য" />
          <Column
            field="total"
            header="মোট"
            body={(row) => (
              <span className="text-red-600 font-bold">
                {fmt(row.total)}
              </span>
            )}
          />
          <Column field="date" header="তারিখ" />
        </DataTable>
      </div>
    </div>
  );
};

export default Returns;