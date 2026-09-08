import axiosInstance from './axiosInstance';
import type { BlogItem, BlogPayload } from '../types/blog';

// Public endpoints
export const fetchBlogs = async (params?: { admin?: boolean; category?: string; status?: string }): Promise<BlogItem[]> => {
  const { data } = await axiosInstance.get<BlogItem[]>('/blogs', { params });
  return data;
};

export const fetchBlogById = async (id: string): Promise<BlogItem> => {
  const { data } = await axiosInstance.get<BlogItem>(`/blogs/${id}`);
  return data;
};

// Admin endpoints
export const createBlog = async (payload: BlogPayload): Promise<BlogItem> => {
  const { data } = await axiosInstance.post<BlogItem>('/blogs', payload);
  return data;
};

export const updateBlog = async (id: string, payload: Partial<BlogPayload>): Promise<BlogItem> => {
  const { data } = await axiosInstance.put<BlogItem>(`/blogs/${id}`, payload);
  return data;
};

export const deleteBlog = async (id: string): Promise<{ message: string }> => {
  const { data } = await axiosInstance.delete<{ message: string }>(`/blogs/${id}`);
  return data;
};
