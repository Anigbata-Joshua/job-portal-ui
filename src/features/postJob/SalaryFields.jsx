import { Field, TextInput, Select } from '../../components/ui/Field.jsx';

export default function SalaryFields({ form, onChange }) {
  return (
    <div className="field-row">
      <Field label="Salary min">
        <TextInput
          type="number" value={form.salaryMin}
          onChange={(e) => onChange({ ...form, salaryMin: e.target.value })}
        />
      </Field>
      <Field label="Salary max">
        <TextInput
          type="number" value={form.salaryMax}
          onChange={(e) => onChange({ ...form, salaryMax: e.target.value })}
        />
      </Field>
      <Field label="Currency">
        <Select value={form.currency} onChange={(e) => onChange({ ...form, currency: e.target.value })}>
          <option value="NGN">NGN</option>
          <option value="USD">USD</option>
        </Select>
      </Field>
    </div>
  );
}
