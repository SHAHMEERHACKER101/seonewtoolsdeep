import { QueryClient } from '@tanstack/react-query';
import axios from 'axios';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      retry: 1,
    },
  },
});

// API request helper
export const apiRequest = async (url: string, options: RequestInit = {}) => {
  const isProUser = localStorage.getItem('nexusrank_pro') === 'true';
  
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      'x-pro-user': isProUser ? 'true' : 'false',
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Network error' }));
    throw new Error(error.error || `HTTP ${response.status}`);
  }

  return response.json();
};