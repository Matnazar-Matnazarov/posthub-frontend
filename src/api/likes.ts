import apiClient from './client';
import type { LikeToggle, LikesStats } from '@/types';

export const likesApi = {
  // Toggle like/dislike on a post
  toggleLike: async (postId: number, isLike = true): Promise<LikeToggle> => {
    const response = await apiClient.post<LikeToggle>(
      `/likes/${postId}/toggle`,
      null,
      { params: { is_like: isLike } }
    );
    return response.data;
  },

  // Get likes stats for a post
  getLikesStats: async (postId: number): Promise<LikesStats> => {
    const response = await apiClient.get<LikesStats>(`/likes/${postId}/stats`);
    return response.data;
  },
};

export default likesApi;
