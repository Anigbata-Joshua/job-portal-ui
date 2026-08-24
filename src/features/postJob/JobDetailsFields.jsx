import { Field, Select } from '../../components/ui/Field.jsx';

const WORK_MODES = ['remote', 'on-site', 'hybrid'];
const EMPLOYMENT = ['full-time', 'part-time', 'contract', 'internship', 'temporary'];
const EXPERIENCE = ['entry', 'mid', 'senior', 'lead', 'executive'];

export default function JobDetailsFields({ form, onChange }) {
  return (
    <>
      <div className="field-row">
        <Field label="Work mode">
          <Select value={form.workMode} onChange={(e) => onChange({ ...form, workMode: e.target.value })}>
            {WORK_MODES.map((w) => <option key={w} value={w}>{w}</option>)}
          </Select>
        </Field>
        <Field label="Employment type">
          <Select value={form.employmentType} onChange={(e) => onChange({ ...form, employmentType: e.target.value })}>
            {EMPLOYMENT.map((t) => <option key={t} value={t}>{t}</option>)}
          </Select>
        </Field>
        <Field label="Experience level">
          <Select value={form.experienceLevel} onChange={(e) => onChange({ ...form, experienceLevel: e.target.value })}>
            {EXPERIENCE.map((t) => <option key={t} value={t}>{t}</option>)}
          </Select>
        </Field>
      </div>
    </>
  );
}
