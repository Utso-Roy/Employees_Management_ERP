// src/pages/Dashboard/employees/EmployeeDialog.jsx
import { useState } from "react";
import { Calendar as CalendarIcon, ChevronDown, ChevronLeft, ChevronRight, X } from "lucide-react";
import { Button } from "primereact/button";
import { Calendar } from "primereact/calendar";
import { Dialog } from "primereact/dialog";
import { Dropdown } from "primereact/dropdown";
import { InputNumber } from "primereact/inputnumber";
import { InputText } from "primereact/inputtext";
import { employeeStatuses } from "../../../config/hrOptions";

const initialValues = {
  name: "", email: "", phone: "", department: "", designation: "", joinDate: null, salary: null, status: "Active",
};

function Field({ name, label, error, children }) {
  return (
    <div className="form-field">
      <label htmlFor={name}>{label}</label>
      {children}
      {error && <p id={`${name}-error`} className="text-xs text-red-700" role="alert">{error}</p>}
    </div>
  );
}

export default function EmployeeDialog({ employee, employees, departments, onClose, onSave }) {
  const [form, setForm] = useState(() => employee ?? initialValues);
  const [errors, setErrors] = useState({});

  function update(name, value) {
    setForm((previous) => ({ ...previous, [name]: value }));
    setErrors((previous) => ({ ...previous, [name]: undefined }));
  }

  const [saving, setSaving] = useState(false);

  async function submit(event) {
    event.preventDefault();
    if (saving) return;
    const values = { ...form, name: form.name.trim(), email: form.email.trim(), phone: form.phone.trim(), designation: form.designation.trim() };
    const nextErrors = {};
    if (!values.name) nextErrors.name = "Enter the employee’s full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) nextErrors.email = "Enter a valid email address.";
    else if (employees.some(({ id, email }) => id !== employee?.id && email.toLowerCase() === values.email.toLowerCase())) {
      nextErrors.email = "This email address is already in use.";
    }
    if (!values.phone) nextErrors.phone = "Enter a phone number.";
    if (!values.department) nextErrors.department = "Choose a department.";
    if (!values.designation) nextErrors.designation = "Enter a designation.";
    if (!(values.joinDate instanceof Date) || !Number.isFinite(values.joinDate.getTime())) nextErrors.joinDate = "Choose a valid join date.";
    if (!Number.isFinite(values.salary) || values.salary < 0) nextErrors.salary = "Enter a salary of zero or more.";
    if (!values.status) nextErrors.status = "Choose a status.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    setSaving(true);
    try { await onSave(values); }
    finally { setSaving(false); }
  }

  const inputAttributes = (name) => ({
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
    "aria-required": true,
  });
  const fieldProps = (name) => ({
    inputId: name,
    value: form[name],
    invalid: Boolean(errors[name]),
    onChange: (event) => update(name, event.value),
  });

  return (
    <Dialog visible modal header={employee ? "Edit employee" : "Add employee"} onHide={onClose}
      closeIcon={<X size={16} aria-hidden="true" />} className="workflow-dialog" style={{ width: "42rem" }}>
      <form noValidate onSubmit={submit}>
        <div className="field-grid">
          {[
            ["name", "Full name", "text"],
            ["email", "Email", "email"],
            ["phone", "Phone", "tel"],
          ].map(([name, label, type]) => (
            <Field key={name} name={name} label={label} error={errors[name]}>
              <InputText id={name} type={type} value={form[name]} invalid={Boolean(errors[name])}
                {...inputAttributes(name)} onChange={(event) => update(name, event.target.value)} />
            </Field>
          ))}
          <Field name="department" label="Department" error={errors.department}>
            <Dropdown {...fieldProps("department")} options={departments} placeholder="Choose department"
              pt={{ input: inputAttributes("department") }} dropdownIcon={<ChevronDown size={16} aria-hidden="true" />} />
          </Field>
          <Field name="designation" label="Designation" error={errors.designation}>
            <InputText id="designation" value={form.designation} invalid={Boolean(errors.designation)}
              {...inputAttributes("designation")} onChange={(event) => update("designation", event.target.value)} />
          </Field>
          <Field name="joinDate" label="Join date" error={errors.joinDate}>
            <Calendar {...fieldProps("joinDate")} dateFormat="M d, yy" showIcon readOnlyInput
              pt={{ input: { root: inputAttributes("joinDate") } }}
              icon={<CalendarIcon size={16} aria-hidden="true" />} prevIcon={<ChevronLeft size={16} aria-hidden="true" />}
              nextIcon={<ChevronRight size={16} aria-hidden="true" />} />
          </Field>
          <Field name="salary" label="Annual salary (USD)" error={errors.salary}>
            <InputNumber inputId="salary" value={form.salary} mode="currency" currency="USD" locale="en-US"
              min={0} invalid={Boolean(errors.salary)} pt={{ input: { root: inputAttributes("salary") } }}
              onValueChange={(event) => update("salary", event.value)} />
          </Field>
          <Field name="status" label="Status" error={errors.status}>
            <Dropdown {...fieldProps("status")} options={employeeStatuses} pt={{ input: inputAttributes("status") }}
              dropdownIcon={<ChevronDown size={16} aria-hidden="true" />} />
          </Field>
        </div>
        <div className="dialog-actions mt-5">
          <Button type="button" label="Cancel" className="button secondary" onClick={onClose} />
          <Button type="submit" disabled={saving} label={employee ? "Save changes" : "Add employee"} className="button" />
        </div>
      </form>
    </Dialog>
  );
}
