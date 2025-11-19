import api from '../../libs/api-client';
import type { AuthResponse, SignupPayload, AuthCredentials } from './types';

const mapAuthResponse = (response: AuthResponse) => response;

export const signupRequest = async (payload: SignupPayload) => {
  const { data } = await api.post<{ data: AuthResponse }>('/auth/signup', payload);
  return mapAuthResponse(data.data);
};

export const loginRequest = async (payload: AuthCredentials) => {
  const { data } = await api.post<{ data: AuthResponse }>('/auth/login', payload);
  return mapAuthResponse(data.data);
};

export const logoutRequest = () => api.post('/auth/logout');

