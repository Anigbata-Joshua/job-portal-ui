import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getCompany } from '../../api/endpoints/companies.js';
import { useAuth } from '../../context/AuthContext.jsx';
import CompanyForm from './CompanyForm.jsx';
import RecruiterInvite from './RecruiterInvite.jsx';
import Skeleton from '../../components/ui/Skeleton.jsx';
import useCompanyMutations from './useCompanyMutations.js';

export default function CompanyProfile() {
  const { user, updateUser } = useAuth();
  const [recruiters, setRecruiters] = useState([]);

  const { data: company, isLoading } = useQuery({
    queryKey: ['companies', user?.companyId],
    queryFn: () => getCompany(user.companyId),
    enabled: !!user?.companyId,
  });

  useEffect(() => {
    if (company) setRecruiters(company.recruiters || []);
  }, [company]);

  const { create, update, invite } = useCompanyMutations({ user, updateUser });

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
        onAdd={async (userId) => {
          const res = await invite.mutateAsync({ id: company._id, userId });
          if (res?.recruiters) setRecruiters(res.recruiters);
        }}
        submitting={invite.isPending}
      />
    </div>
  );
}
