// src/Components/common/EditorDialog.jsx
import { useState } from 'react';
import { Dialog } from "primereact/dialog";
import { X } from "lucide-react";

export default function EditorDialog({ title, onClose, onSave, fields, validate }) {
  const [saving, setSaving] = useState(false);

  async function submit(event) {
    event.preventDefault();
    if (saving) return;
    const values = Object.fromEntries(new FormData(event.currentTarget));
    const error = validate?.(values);
    if (error) {
      const field = event.currentTarget.elements.namedItem(error.field);
      field.setCustomValidity(error.message);
      field.reportValidity();
      return;
    }
    setSaving(true);
    try { await onSave(values); }
    finally { setSaving(false); }
  }

  return (
    <Dialog visible modal header={title} closeIcon={<X size={18} />} onHide={onClose} className="workflow-dialog" style={{ width: "34rem" }}>
      <form className="space-y-5 pt-4" onSubmit={submit} onInput={(event) => {
        for (const field of event.currentTarget.elements) field.setCustomValidity?.("");
      }}>
        <div className="field-grid">
          {fields.map(({ name, label, options, value, type = "text", ...props }) => (
            <label key={name} className="form-field text-sm font-semibold">
              {label}
              {options ? <select name={name} className="field" defaultValue={value} required>
                <option value="">Select {label.toLowerCase()}</option>
                {options.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
              </select> : <input name={name} type={type} className="field" defaultValue={value} required {...props} />}
            </label>
          ))}
        </div>
        <div className="dialog-actions">
          <button type="button" className="button secondary" onClick={onClose}>Cancel</button>
          <button className="button" type="submit" disabled={saving}>{saving ? "Saving..." : "Save record"}</button>
        </div>
      </form>
    </Dialog>
  );
}
