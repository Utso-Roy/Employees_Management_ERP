import { FormField, PageHeader, TableRegion } from "../../Components/Presentation";
import React, { useState } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Dropdown } from "primereact/dropdown";
import { toast } from "react-toastify";

import { Plus } from "lucide-react";

const PRODUCTS = ["চাল ২৫কেজি", "চিনি ১কেজি"];

const fmt = (n) => `৳${Number(n).toLocaleString()}`;

const Returns = () => {
  const [formError, setFormError] = useState("");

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
      setFormError("সব তথ্য পূরণ করুন");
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

    setFormError("");
    toast.success("রিটার্ন যোগ হয়েছে");
  };

  return (
    <div lang="bn">

      <PageHeader title="পণ্য রিটার্ন ব্যবস্থাপনা" />

      {/* Form */}
      <form className="panel panel-padding field-grid transaction-grid mb-5" onSubmit={(event) => { event.preventDefault(); handleAdd(); }}>
        {formError && <p className="form-error col-span-full" role="alert">{formError}</p>}
        <FormField id="returns-customer" label="গ্রাহকের নাম">
          <input id="returns-customer"
            className="field"
            value={form.customer}
            onChange={(e) =>
              setForm({ ...form, customer: e.target.value })
            }
          />
        </FormField>

        <FormField id="returns-product" label="পণ্য">
          <Dropdown inputId="returns-product"
            value={form.product}
            options={PRODUCTS.map((p) => ({ label: p, value: p }))}
            onChange={(e) =>
              setForm({ ...form, product: e.value })
            }
          />
        </FormField>

        <FormField id="returns-qty" label="পরিমাণ">
          <input id="returns-qty"
            type="number"
            step="any"
            className="field"
            value={form.qty}
            onChange={(e) =>
              setForm({ ...form, qty: e.target.value })
            }
          />
        </FormField>

        <FormField id="returns-price" label="মূল্য">
          <input id="returns-price"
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
          <div className="font-bold text-red-600">
            রিটার্ন মোট: {fmt(total)}
          </div>

          <button
            type="submit"
            className="button"
          >
            <Plus size={16} /> রিটার্ন যোগ করুন
          </button>
        </div>
      </form>

      {/* Table */}
      <div className="panel">
        <h2 className="section-heading panel-padding">রিটার্নের তালিকা</h2>
        <TableRegion label="রিটার্নের তালিকা">
          <DataTable
            tableStyle={{ minWidth: "620px" }} value={data} paginator rows={5}
            paginatorTemplate="PrevPageLink PageLinks NextPageLink"
            emptyMessage="কোন লেনদেন পাওয়া যায়নি">
            <Column field="id" header="রিটার্ন আইডি" />
            <Column field="customer" header="গ্রাহক" />
            <Column field="product" header="পণ্য" />
            <Column field="qty" className="numeric" header="পরিমাণ" />
            <Column field="price" className="numeric" header="মূল্য" body={(row) => fmt(row.price)} />
            <Column
              field="total" className="numeric"
              header="মোট"
              body={(row) => (
                <span className="text-red-600 font-bold">
                  {fmt(row.total)}
                </span>
              )}
            />
            <Column field="date" header="তারিখ" />
          </DataTable>
        </TableRegion>
      </div>
    </div>
  );
};

export default Returns;