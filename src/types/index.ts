// User Types
export interface User {
  id: number;
  username: string;
  email: string;
  first_name: string | null;
  last_name: string | null;
  is_active: boolean;
  is_staff: boolean;
  is_superuser?: boolean;
  picture?: string | null;
  phone?: string | null;
  created?: string;
}

export interface UserCreate {
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  password: string;
  phone?: string;
  picture?: string;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface TokenResponse {
  access_token: string;
  refresh_token?: string;
  token_type: string;
  expires_in: number;
  user?: User;
}

// Post Types
export interface PostUser {
  id: number;
  username: string;
  first_name: string | null;
  last_name: string | null;
  picture: string | null;
}

export interface PostImage {
  id: number;
  image: string;
  is_active: boolean;
  post_id: number;
  created: string;
}

export interface Post {
  id: number;
  name: string;
  title: string;
  text: string;
  is_active: boolean;
  user_id: number;
  created: string;
  updated?: string | null;
}

export interface PostWithImages extends Post {
  images: PostImage[];
}

export interface PostList {
  id: number;
  name: string;
  title: string;
  text: string;
  user_id: number;
  user: PostUser | null;
  created: string;
  updated: string | null;
  images: PostImage[];
  likes_count: number;
  dislikes_count: number;
  comments_count: number;
  views_count: number;
}

export interface LikesStats {
  likes_count: number;
  dislikes_count: number;
  user_liked: boolean | null;
}

export interface CommentUser {
  id: number;
  username: string;
  first_name: string | null;
  last_name: string | null;
  picture: string | null;
}

export interface Comment {
  id: number;
  comment: string;
  is_active: boolean;
  user_id: number;
  post_id: number;
  parent_id: number | null;
  created: string;
  updated: string | null;
  user: CommentUser | null;
  replies: Comment[];
  likes_count: number;
}

export interface PostDetail extends PostList {
  comments: Comment[];
  likes: LikesStats;
  user_liked: boolean | null;
  is_liked: boolean;
  is_owner: boolean;
}

export interface PostCreate {
  name: string;
  title: string;
  text: string;
}

export interface PostUpdate {
  name?: string;
  title?: string;
  text?: string;
  is_active?: boolean;
}

// Comment Types
export interface CommentCreate {
  comment: string;
  is_active?: boolean;
  parent_id?: number | null;
}

export interface CommentUpdate {
  comment?: string;
  is_active?: boolean;
}

// Like Types
export interface Like {
  id: number;
  is_like: boolean;
  user_id: number;
  post_id: number;
  created: string;
}

export interface LikeCreate {
  is_like?: boolean;
}

export interface LikeToggle {
  liked: boolean;
  likes_count: number;
  dislikes_count: number;
}

// Stats Types
export interface UserStats {
  posts_count: number;
  total_likes: number;
  total_comments: number;
  total_views: number;
}

// API Response Types
export interface ApiError {
  detail: string;
  request_id?: string;
}

export interface MessageResponse {
  message: string;
}

// Auth State
export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}
