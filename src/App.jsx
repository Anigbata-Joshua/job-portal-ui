import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext.jsx';
import { ToastProvider } from './components/ui/Toast.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Layout from './components/Layout.jsx';

import Home from './pages/Home.jsx';
import AuthPage from './pages/AuthPage.jsx';

// Thin page wrappers — each just re-exports its feature component.
import JobBoardPage from './pages/JobBoardPage.jsx';
import JobDetailPage from './pages/JobDetailPage.jsx';
import MyApplicationsPage from './pages/MyApplicationsPage.jsx';
import SavedJobsPage from './pages/SavedJobsPage.jsx';
import ResumesPage from './pages/ResumesPage.jsx';
import NotificationsPage from './pages/NotificationsPage.jsx';
import SeekerReportPage from './pages/SeekerReportPage.jsx';
import CompanyPage from './pages/CompanyPage.jsx';
import PostJobPage from './pages/PostJobPage.jsx';
import MyJobsPage from './pages/MyJobsPage.jsx';
import MyJobDetailPage from './pages/MyJobDetailPage.jsx';
import ApplicantsPage from './pages/ApplicantsPage.jsx';
import EmployerReportPage from './pages/EmployerReportPage.jsx';
import AdminPendingPage from './pages/AdminPendingPage.jsx';
import AdminReportsPage from './pages/AdminReportsPage.jsx';

// After login, send each role somewhere useful.
function HomeRedirect() {
  const { user } = useAuth();
  if (!user) return <Home />;            // public landing for guests
  if (user.role === 'admin') return <Navigate to="/admin/pending" replace />;
  if (user.role === 'job_seeker') return <Navigate to="/jobs" replace />;
  return <Navigate to="/employer/dashboard" replace />;
}

// "Dashboard" landing for employers/recruiters — reuses the EmployerReport
// view since that's already the at-a-glance summary they want to see first.
function EmployerDashboard() {
  return <Navigate to="/reports" replace />;
}

export default function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            {/* Public */}
            <Route path="/" element={<HomeRedirect />} />
            <Route path="/auth" element={<AuthPage />} />

            {/* Authenticated shell */}
            <Route
              element={
                <ProtectedRoute>
                  <Layout />
                </ProtectedRoute>
              }
            >
              {/* Job seeker */}
              <Route path="/jobs"           element={<ProtectedRoute roles={['job_seeker']}><JobBoardPage /></ProtectedRoute>} />
              <Route path="/jobs/:id"       element={<ProtectedRoute><JobDetailPage /></ProtectedRoute>} />
              <Route path="/applications"   element={<ProtectedRoute roles={['job_seeker']}><MyApplicationsPage /></ProtectedRoute>} />
              <Route path="/saved"          element={<ProtectedRoute roles={['job_seeker']}><SavedJobsPage /></ProtectedRoute>} />
              <Route path="/resumes"        element={<ProtectedRoute roles={['job_seeker']}><ResumesPage /></ProtectedRoute>} />
              <Route path="/my-report"      element={<ProtectedRoute roles={['job_seeker']}><SeekerReportPage /></ProtectedRoute>} />

              {/* Shared */}
              <Route path="/notifications"  element={<NotificationsPage />} />

              {/* Employer / recruiter */}
              <Route path="/company"                element={<ProtectedRoute roles={['employer', 'recruiter']}><CompanyPage /></ProtectedRoute>} />
              <Route path="/post-job"               element={<ProtectedRoute roles={['employer', 'recruiter']}><PostJobPage /></ProtectedRoute>} />
              <Route path="/my-jobs"                element={<ProtectedRoute roles={['employer', 'recruiter']}><MyJobsPage /></ProtectedRoute>} />
              <Route path="/my-jobs/:jobId"         element={<ProtectedRoute roles={['employer', 'recruiter']}><MyJobDetailPage /></ProtectedRoute>} />
              <Route path="/applicants/:jobId"      element={<ProtectedRoute roles={['employer', 'recruiter']}><ApplicantsPage /></ProtectedRoute>} />
              <Route path="/reports"                element={<ProtectedRoute roles={['employer', 'recruiter']}><EmployerReportPage /></ProtectedRoute>} />
              <Route path="/employer/dashboard"     element={<ProtectedRoute roles={['employer', 'recruiter']}><EmployerDashboard /></ProtectedRoute>} />

              {/* Admin */}
              <Route path="/admin/pending"  element={<ProtectedRoute roles={['admin']}><AdminPendingPage /></ProtectedRoute>} />
              <Route path="/admin/reports"  element={<ProtectedRoute roles={['admin']}><AdminReportsPage /></ProtectedRoute>} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ToastProvider>
  );
}
