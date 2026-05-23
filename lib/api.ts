// lib/api.ts
const API_URL = '/api';

export const setToken = (token: string) => {
  localStorage.setItem('auth_token', token);
};

export const getToken = (): string | null => {
  return localStorage.getItem('auth_token');
};

export const removeToken = () => {
  localStorage.removeItem('auth_token');
};

async function apiCall<T>(
  endpoint: string,
  method: 'GET' | 'POST' = 'GET',
  data?: any
): Promise<T> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  const token = getToken();
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    method,
    headers,
    body: data ? JSON.stringify(data) : undefined,
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.error || 'Something went wrong');
  }

  return result.data;
}

export const login = async (email: string, password: string) => {
  const result = await apiCall<{ token: string; user: User }>('/auth/login', 'POST', { email, password });
  
  localStorage.setItem('user', JSON.stringify(result.user));
  localStorage.setItem('patientId', result.user.id);
  localStorage.setItem('patientName', result.user.name || 'Patient');
  localStorage.setItem('userRole', result.user.role);
  
  return result;
};

export const register = (email: string, password: string, name: string, phone: string) => {
  return apiCall<{ user: User }>('/auth/register', 'POST', { email, password, name, phone });
};

export const getPatientTests = (patientId: string) => {
  return apiCall<Test[]>('/patients/' + patientId + '/tests');
};

export const getTestResults = (patientId: string, testId: string) => {
  return apiCall<{ test_info: Test; results: LabResult[] }>(
    `/patients/${patientId}/tests/${testId}/results`
  );
};

export interface User {
  id: string;
  email: string;
  name?: string;
  role: string;
}

export interface Test {
  id: string;
  patient_id: string;
  test_name: string;
  test_date: string;
  status: 'pending' | 'ready' | 'reviewed';
  doctor_name?: string;
  results_count?: number;
}

export interface LabResult {
  id: string;
  parameter_name: string;
  result_value: number;
  unit: string;
  normal_min: number;
  normal_max: number;
  status: 'high' | 'low' | 'normal';
  simple_explanation: string;
  medical_note?: string;
}