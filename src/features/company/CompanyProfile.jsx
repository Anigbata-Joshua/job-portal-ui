import { useEffect, useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getCompany, createCompany, updateCompany, addRecruiter } from '../../api/endpoints/companies.js';
import { useAuth } from '../../context/AuthContext.jsx';
import CompanyForm from './CompanyForm.jsx';
import RecruiterInvite from './RecruiterInvite.jsx';
import Banner from '../../components/ui/Banner.jsx';
import Skeleton from '../../components/ui/Skeleton.jsx';
import { useToast } from '../../components/ui/Toast.jsx';

export default function CompanyProfile() {
  const { user, updateUser } = useAuth();
  const toast = useToast();
  const queryClient = useQueryClient();
  const [recruiters, setRecruiters] = useState([]);

  const { data: company, isLoading } = useQuery({
    queryKey: ['companies', user?.companyId],
    queryFn: () => getCompany(user.companyId),
    enabled: !!user?.companyId,
  });

  useEffect(() => {
    if (company) setRecruiters(company.recruiters || []);
  }, [company]);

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
      setRecruiters(c.recruiters || []);
      toast.push('Recruiter added', 'success');
    },
    onError: (err) => toast.push(err.response?.data?.message || 'Invite failed', 'error'),
  });

  if (!user?.companyId && !isLoading) {
    return (
      <CompanyForm
        mode="create"
        onSubmit={(body) => create.mutate(body)}
        submitting={create.isPending}
      />
    );
  }

  if (isLoading || !company) return <Skeleton height={300} />;

  return (
    <div>
      <div className="page-eyebrow">Employer</div>
      <h1 style={{ marginBottom: 20 }}>My company</h1>

      <div className="banner banner-info" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span>Verification status</span>
        <span className={`badge ${company.isVerified ? 'badge-teal' : 'badge-amber'}`}>
          {company.isVerified ? 'Verified' : 'Pending review'}
        </span>
      </div>

      <div style={{ marginBottom: 20 }}>
        <CompanyForm
          mode="edit"
          company={company}
          onSubmit={(body) => update.mutate({ id: company._id, body })}
          submitting={update.isPending}
        />
      </div>

      <RecruiterInvite
        recruiters={recruiters}
        onAdd={(userId) => invite.mutate({ id: company._id, userId })}
        submitting={invite.isPending}
      />
    </div>
  );
}
