// src/api/users.ts

import api from '../lib/api';

export interface User {
  id: number;
  username: string;
  email: string;
  role: 'admin' | 'editor' | 'viewer';
  status: 'active' | 'disabled';
  createdAt: string;
}

export interface CreateUserRequest {
  username: string;
  email: string;
  password: string;
  role: User['role'];
}

export interface UpdateUserRequest {
  email?: string;
  role?: User['role'];
  status?: User['status'];
}

export interface PageResult<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
}

export async function getUsers(
  page: number = 0,
  size: number = 10
): Promise<PageResult<User>> {
  const response = await api.get<PageResult<User>>('/users', {
    params: { page, size },
  });
  return response.data;
}

export async function getUserById(id: number): Promise<User> {
  const response = await api.get<User>(`/users/${id}`);
  return response.data;
}

export async function createUser(data: CreateUserRequest): Promise<User> {
  const response = await api.post<User>('/users', data);
  return response.data;
}

export async function updateUser(
  id: number,
  data: UpdateUserRequest
): Promise<User> {
  const response = await api.patch<User>(`/users/${id}`, data);
  return response.data;
}

export async function deleteUser(id: number): Promise<void> {
  await api.delete(`/users/${id}`);
}