import api from '../client.js';

export const listPendingCompanies = () =>
  api.get('/admin/companies/pending').then((r) => r.data.companies);

// Full company list — verified + unverified. Powers the admin companies table.
// `filter` is one of 'all' | 'verified' | 'pending' (defaults to 'all').
export const listAllCompanies = (filter = 'all') =>
  api.get('/admin/companies', { params: { filter } }).then((r) => r.data.companies);

// Single-company deep-dive used by the table's "View report" modal.
export const getCompanyReport = (id) =>
  api.get(`/admin/companies/${id}`).then((r) => r.data.company);

export const verifyCompany = (id) =>
  api.patch(`/admin/companies/${id}/verify`).then((r) => r.data.company);
