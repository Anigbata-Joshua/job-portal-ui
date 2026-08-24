import api from '../client.js';

export const listPendingCompanies = () =>
  api.get('/admin/companies/pending').then((r) => r.data.companies);

export const verifyCompany = (id) =>
  api.patch(`/admin/companies/${id}/verify`).then((r) => r.data.company);
