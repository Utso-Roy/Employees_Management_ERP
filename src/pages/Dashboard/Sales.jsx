import { FormField, PageHeader, TableRegion, StatusBadge } from "../../Components/Presentation";
import React, { useState, useRef } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Dropdown } from "primereact/dropdown";
import { toast } from "react-toastify";
import { FilterMatchMode } from "primereact/api";

import { Plus, Download } from "lucide-react";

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
  const [formError, setFormError] = useState("");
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
      setFormError("সব তথ্য পূরণ করুন");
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

    setFormError("");
    toast.success("নতুন বিক্রয় যুক্ত হয়েছে");
  };

  return (
    <div lang="bn">

      <PageHeader title="বিক্রয় ব্যবস্থাপনা" actions={<button type="button" className="button secondary" onClick={() => dt.current.exportCSV()}><Download size={16} aria-hidden="true" /> রিপোর্ট ডাউনলোড</button>} />

      {/* Form */}
      <form className="panel panel-padding field-grid transaction-grid mb-5" onSubmit={(event) => { event.preventDefault(); onSave(); }}>
        {formError && <p className="form-error col-span-full" role="alert">{formError}</p>}
        <FormField id="sales-customer" label="গ্রাহকের নাম">
          <input id="sales-customer"
            className="field"
            value={form.customer}
            onChange={(e) =>
              setForm({ ...form, customer: e.target.value })
            }
          />
        </FormField>

        <FormField id="sales-product" label="পণ্য">
          <Dropdown inputId="sales-product"
            value={form.product}
            options={PRODUCTS.map((p) => ({ label: p, value: p }))}
            onChange={(e) =>
              setForm({ ...form, product: e.value })
            }
          />
        </FormField>

        <FormField id="sales-qty" label="পরিমাণ">
          <input id="sales-qty"
            type="number"
            step="any"
            className="field"
            value={form.qty}
            onChange={(e) =>
              setForm({ ...form, qty: e.target.value })
            }
          />
        </FormField>

        <FormField id="sales-price" label="মূল্য">
          <input id="sales-price"
            type="number"
            step="any"
            className="field"
            value={form.price}
            onChange={(e) =>
              setForm({ ...form, price: e.target.value })
            }
          />
        </FormField>

        <div className="form-actions col-span-full border-t border-slate-200 pt-3">
          <div className="font-bold text-green-600">
            মোট: {fmt(autoTotal)}
          </div>

          <button
            type="submit"
            className="button"
          >
            <Plus size={16} /> বিক্রয় যোগ করুন
          </button>
        </div>
      </form>

      {/* Table */}
      <div className="panel">
        <div className="table-toolbar panel-padding !mb-0">
          <h2 className="section-heading">লেনদেনের তালিকা</h2>
          <div className="flex flex-wrap gap-2">
              <input
                className="field w-full sm:w-auto" aria-label="লেনদেন খুঁজুন"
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
                aria-label="স্ট্যাটাস" placeholder="স্ট্যাটাস"
              />
          </div>
        </div>

        <TableRegion label="বিক্রয়ের তালিকা">
          <DataTable
            tableStyle={{ minWidth: "620px" }}
            ref={dt}
            value={data}
            paginator
            rows={5}
            paginatorTemplate="PrevPageLink PageLinks NextPageLink"
            emptyMessage="কোন লেনদেন পাওয়া যায়নি"
            filters={filters}
            globalFilterFields={["customer", "product", "id"]}
          >
            <Column field="id" header="আইডি" />
            <Column field="customer" header="গ্রাহক" />
            <Column field="product" header="পণ্য" />
            <Column field="qty" className="numeric" header="পরিমাণ" />
            <Column field="price" className="numeric" header="মূল্য" body={(row) => fmt(row.price)} />
            <Column
              field="total" className="numeric"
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
                <StatusBadge tone={row.status === "পরিশোধিত" ? "success" : "warning"}>{row.status}</StatusBadge>
              )}
            />
          </DataTable>
        </TableRegion>
      </div>
    </div>
  );
}