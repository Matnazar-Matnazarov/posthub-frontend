import apiClient from './client';
import type { Comment, CommentCreate, CommentUpdate } from '@/types';

export const commentsApi = {
  // Get comments for a post (public)
  getPostComments: async (postId: number): Promise<Comment[]> => {
    const response = await apiClient.get<Comment[]>(`/comments/post/${postId}`);
    return response.data;
  },

  // Get single comment
  getComment: async (commentId: number): Promise<Comment> => {
    const response = await apiClient.get<Comment>(`/comments/${commentId}`);
    return response.data;
  },

  // Create comment (requires auth)
  createComment: async (postId: number, data: CommentCreate): Promise<Comment> => {
    const response = await apiClient.post<Comment>(`/comments/${postId}`, data);
    return response.data;
  },

  // Reply to comment (requires auth)
  replyToComment: async (postId: number, parentId: number, data: CommentCreate): Promise<Comment> => {
    const response = await apiClient.post<Comment>(`/comments/${postId}/reply/${parentId}`, data);
    return response.data;
  },

  // Update comment (requires auth, owner only)
  updateComment: async (commentId: number, data: CommentUpdate): Promise<Comment> => {
    const response = await apiClient.put<Comment>(`/comments/${commentId}`, data);
    return response.data;
  },

  // Delete comment (requires auth, owner or staff)
  deleteComment: async (commentId: number): Promise<void> => {
    await apiClient.delete(`/comments/${commentId}`);
  },
};

export default commentsApi;
