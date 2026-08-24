import { useState, useEffect } from 'react';
import { Field, TextInput, TextArea, Select } from '../../components/ui/Field.jsx';
import Button from '../../components/ui/Button.jsx';

const empty = { name: '', description: '', website: '', industry: '', size: '11-50', logo: '' };
const SIZES = ['1-10', '11-50', '51-200', '201-500', '500+'];

export default function CompanyForm({ mode, company, onSubmit, submitting }) {
  const [form, setForm] = useState(empty);

  useEffect(() => {
    if (company) {
      setForm({
        name: company.name || '',
        description: company.description || '',
        website: company.website || '',
        industry: company.industry || '',
        size: company.size || '11-50',
        logo: company.logo || '',
      });
    }
  }, [company]);

  const submit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form className="card" onSubmit={submit}>
      <h3 style={{ marginBottom: 14 }}>{mode === 'edit' ? 'Company profile' : 'Create your company'}</h3>
      <Field label="Name">
        <TextInput
          required value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
      </Field>
      <Field label="Description">
        <TextArea
          required value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
      </Field>
      <div className="field-row">
        <Field label="Industry">
          <TextInput
            required value={form.industry}
            onChange={(e) => setForm({ ...form, industry: e.target.value })}
          />
        </Field>
        <Field label="Size">
          <Select value={form.size} onChange={(e) => setForm({ ...form, size: e.target.value })}>
            {SIZES.map((s) => <option key={s}>{s}</option>)}
          </Select>
        </Field>
      </div>
      <Field label="Website">
        <TextInput
          value={form.website}
          onChange={(e) => setForm({ ...form, website: e.target.value })}
          placeholder="https://…"
        />
      </Field>
      <Button type="submit" variant="primary" size="sm" loading={submitting}>
        {submitting
          ? (mode === 'edit' ? 'Saving…' : 'Creating…')
          : (mode === 'edit' ? 'Save changes' : 'Create company')}
      </Button>
    </form>
  );
}
