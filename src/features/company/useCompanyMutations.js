import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createCompany, updateCompany, addRecruiter } from '../../api/endpoints/companies.js';
import { useToast } from '../../components/ui/Toast.jsx';

// Centralized mutations + toasts for the company profile. Returns stable
// handlers so CompanyProfile stays thin.
export default function useCompanyMutations({ user, updateUser }) {
  const toast = useToast();
  const queryClient = useQueryClient();

  const create = useMutation({
    mutationFn: createCompany,
    onSuccess: (c) => {
      updateUser({ role: 'employer', companyId: c._id });
      queryClient.invalidateQueries({ queryKey: ['companies', c._id] });
      toast.push('Company created. It needs admin verification before you can post jobs.', 'success');
    },
    onError: (err) => toast.push(err.response?.data?.message || 'Could not create company', 'error'),
  });

  const update = useMutation({
    mutationFn: ({ id, body }) => updateCompany(id, body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['companies', user.companyId] });
      toast.push('Company updated', 'success');
    },
    onError: (err) => toast.push(err.response?.data?.message || 'Update failed', 'error'),
  });

  const invite = useMutation({
    mutationFn: ({ id, userId }) => addRecruiter(id, userId),
    onSuccess: (c) => {
      toast.push('Recruiter added', 'success');
      // Caller reads recruiters from this response and updates its own state.
      return c;
    },
    onError: (err) => toast.push(err.response?.data?.message || 'Invite failed', 'error'),
  });

  return { create, update, invite };
}
