import apiClient from './client';
import type { PostList, PostDetail, PostUpdate, UserStats } from '@/types';

export const postsApi = {
  // Public endpoints
  getPosts: async (skip = 0, limit = 20): Promise<PostList[]> => {
    const response = await apiClient.get<PostList[]>('/posts/', {
      params: { skip, limit },
    });
    return response.data;
  },

  getPost: async (postId: number): Promise<PostDetail> => {
    const response = await apiClient.get<PostDetail>(`/posts/${postId}`);
    return response.data;
  },

  // Protected endpoints
  getMyPosts: async (skip = 0, limit = 20): Promise<PostList[]> => {
    const response = await apiClient.get<PostList[]>('/posts/my', {
      params: { skip, limit },
    });
    return response.data;
  },

  getStats: async (): Promise<UserStats> => {
    const response = await apiClient.get<UserStats>('/posts/stats');
    return response.data;
  },

  createPost: async (formData: FormData): Promise<PostDetail> => {
    const response = await apiClient.post<PostDetail>('/posts/', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },

  updatePost: async (postId: number, data: PostUpdate): Promise<PostDetail> => {
    const response = await apiClient.put<PostDetail>(`/posts/${postId}`, data);
    return response.data;
  },

  deletePost: async (postId: number): Promise<void> => {
    await apiClient.delete(`/posts/${postId}`);
  },
};

export default postsApi;
