import { Field, TextInput, Select } from '../../components/ui/Field.jsx';
import Button from '../../components/ui/Button.jsx';

export default function JobFilters({ value, onChange, onSubmit }) {
  const set = (patch) => onChange({ ...value, ...patch });
  return (
    <form className="card" style={{ marginBottom: 20 }} onSubmit={onSubmit}>
      <div className="field-row">
        <Field label="Keyword">
          <TextInput
            placeholder="Title, skill…"
            value={value.search}
            onChange={(e) => set({ search: e.target.value })}
          />
        </Field>
        <Field label="Location">
          <TextInput
            placeholder="City, country…"
            value={value.location}
            onChange={(e) => set({ location: e.target.value })}
          />
        </Field>
        <Field label="Type">
          <Select
            value={value.employmentType}
            onChange={(e) => set({ employmentType: e.target.value })}
          >
            <option value="">Any</option>
            <option value="full-time">Full-time</option>
            <option value="part-time">Part-time</option>
            <option value="contract">Contract</option>
            <option value="internship">Internship</option>
            <option value="temporary">Temporary</option>
          </Select>
        </Field>
        <Field label="Work mode">
          <Select
            value={value.workMode}
            onChange={(e) => set({ workMode: e.target.value })}
          >
            <option value="">Any</option>
            <option value="remote">Remote</option>
            <option value="on-site">On-site</option>
            <option value="hybrid">Hybrid</option>
          </Select>
        </Field>
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <Button type="submit" variant="dark" size="sm">Search</Button>
        <Button type="button" variant="ghost" size="sm"
          onClick={() => onChange({ search: '', location: '', employmentType: '', workMode: '' })}
        >
          Clear
        </Button>
      </div>
    </form>
  );
}
