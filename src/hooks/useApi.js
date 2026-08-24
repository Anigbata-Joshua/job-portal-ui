import { useQuery } from '@tanstack/react-query';
import * as jobsApi from '../api/endpoints/jobs.js';
import * as notifApi from '../api/endpoints/notifications.js';
import * as reportsApi from '../api/endpoints/reports.js';

// Centralized React Query hooks for the most-hit read endpoints.
// Each carries its own staleTime tuned to how fresh the data needs to feel.

export const jobKeys = {
  all:     ['jobs'],
  lists:   () => [...jobKeys.all, 'list'],
  list:    (params) => [...jobKeys.lists(), params],
  detail:  (id) => [...jobKeys.all, 'detail', id],
};

export function useJobs(params = {}) {
  return useQuery({
    queryKey: jobKeys.list(params),
    queryFn: () => jobsApi.searchJobs(params),
    staleTime: 30_000,
  });
}

export function useJob(id) {
  return useQuery({
    queryKey: jobKeys.detail(id),
    queryFn: () => jobsApi.getJob(id),
    enabled: !!id,
    staleTime: 30_000,
  });
}

// Notifications: staleTime is shorter because unread state matters.
export const notifKeys = { all: ['notifications'] };

export function useNotifications() {
  return useQuery({
    queryKey: notifKeys.all,
    queryFn: notifApi.listNotifications,
    staleTime: 10_000,
  });
}

// Reports: per-role caching.
export function useSeekerReport() {
  return useQuery({
    queryKey: ['reports', 'seeker'],
    queryFn: reportsApi.seekerReport,
    staleTime: 60_000,
  });
}

export function useEmployerReport() {
  return useQuery({
    queryKey: ['reports', 'employer'],
    queryFn: reportsApi.employerReport,
    staleTime: 60_000,
  });
}

export function useAdminReport() {
  return useQuery({
    queryKey: ['reports', 'admin'],
    queryFn: reportsApi.adminReport,
    staleTime: 60_000,
  });
}
