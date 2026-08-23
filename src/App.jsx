import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Layout from './components/Layout.jsx';

import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import JobBoard from './pages/JobBoard.jsx';
import JobDetail from './pages/JobDetail.jsx';
import MyApplications from './pages/MyApplications.jsx';
import SavedJobs from './pages/SavedJobs.jsx';
import Resumes from './pages/Resumes.jsx';
import Notifications from './pages/Notifications.jsx';
import SeekerReport from './pages/SeekerReport.jsx';
import Company from './pages/Company.jsx';
import PostJob from './pages/PostJob.jsx';
import MyJobs from './pages/MyJobs.jsx';
import Applicants from './pages/Applicants.jsx';
import EmployerReport from './pages/EmployerReport.jsx';
import AdminPending from './pages/AdminPending.jsx';
import AdminReports from './pages/AdminReports.jsx';

function HomeRedirect() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (user.role === 'admin') return <Navigate to="/admin/pending" replace />;
  if (user.role === 'job_seeker') return <Navigate to="/jobs" replace />;
  return <Navigate to="/company" replace />;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route path="/" element={<HomeRedirect />} />

            {/* Job seeker */}
            <Route path="/jobs" element={<ProtectedRoute roles={['job_seeker']}><JobBoard /></ProtectedRoute>} />
            <Route path="/jobs/:id" element={<ProtectedRoute><JobDetail /></ProtectedRoute>} />
            <Route path="/applications" element={<ProtectedRoute roles={['job_seeker']}><MyApplications /></ProtectedRoute>} />
            <Route path="/saved" element={<ProtectedRoute roles={['job_seeker']}><SavedJobs /></ProtectedRoute>} />
            <Route path="/resumes" element={<ProtectedRoute roles={['job_seeker']}><Resumes /></ProtectedRoute>} />
            <Route path="/my-report" element={<ProtectedRoute roles={['job_seeker']}><SeekerReport /></ProtectedRoute>} />

            {/* Shared */}
            <Route path="/notifications" element={<Notifications />} />

            {/* Employer / recruiter */}
            <Route path="/company" element={<ProtectedRoute roles={['employer', 'recruiter']}><Company /></ProtectedRoute>} />
            <Route path="/post-job" element={<ProtectedRoute roles={['employer', 'recruiter']}><PostJob /></ProtectedRoute>} />
            <Route path="/my-jobs" element={<ProtectedRoute roles={['employer', 'recruiter']}><MyJobs /></ProtectedRoute>} />
            <Route path="/applicants/:jobId" element={<ProtectedRoute roles={['employer', 'recruiter']}><Applicants /></ProtectedRoute>} />
            <Route path="/reports" element={<ProtectedRoute roles={['employer', 'recruiter']}><EmployerReport /></ProtectedRoute>} />

            {/* Admin */}
            <Route path="/admin/pending" element={<ProtectedRoute roles={['admin']}><AdminPending /></ProtectedRoute>} />
            <Route path="/admin/reports" element={<ProtectedRoute roles={['admin']}><AdminReports /></ProtectedRoute>} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
