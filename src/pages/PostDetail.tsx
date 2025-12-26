import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAppSelector } from '@/hooks';
import { postsApi, commentsApi, likesApi } from '@/api';
import type { PostDetail as PostDetailType, Comment } from '@/types';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import {
  ArrowLeft,
  Heart,
  MessageCircle,
  Eye,
  Calendar,
  Share2,
  MoreHorizontal,
  Send,
  Loader2,
  TrendingUp,
  Sparkles,
  Reply,
  Trash2,
  Edit3,
  Check,
  X,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export default function PostDetail() {
  const { t } = useTranslation();
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAppSelector((state) => state.auth);
  
  const [post, setPost] = useState<PostDetailType | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);
  const [newComment, setNewComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [replyingTo, setReplyingTo] = useState<number | null>(null);
  const [replyText, setReplyText] = useState('');
  const [editingComment, setEditingComment] = useState<number | null>(null);
  const [editText, setEditText] = useState('');
  const [expandedReplies, setExpandedReplies] = useState<Set<number>>(new Set());
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const fetchPost = async () => {
      if (!id) return;
      
      try {
        const [postData, commentsData] = await Promise.all([
          postsApi.getPost(parseInt(id)),
          commentsApi.getPostComments(parseInt(id)),
        ]);
        setPost(postData);
        setComments(commentsData);
        setLikeCount(postData.likes_count);
        setLiked(postData.is_liked || false);
      } catch (error) {
        console.error('Failed to fetch post:', error);
        toast.error('Post topilmadi');
        navigate('/posts');
      } finally {
        setLoading(false);
      }
    };
    fetchPost();
  }, [id, navigate]);

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('uz-UZ', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const handleLike = async () => {
    if (!isAuthenticated) {
      toast.error(t('loginRequired'));
      navigate('/login');
      return;
    }
    if (!id) return;

    try {
      const result = await likesApi.toggleLike(parseInt(id));
      setLiked(result.liked);
      setLikeCount(result.likes_count);
    } catch (error) {
      console.error('Failed to toggle like:', error);
      toast.error('Xatolik yuz berdi');
    }
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success(t('linkCopied'));
    } catch {
      toast.error('Nusxalashda xatolik');
    }
  };

  const handleSubmitComment = async () => {
    if (!isAuthenticated) {
      toast.error(t('loginRequired'));
      navigate('/login');
      return;
    }
    if (!id || !newComment.trim()) return;

    setSubmitting(true);
    try {
      await commentsApi.createComment(parseInt(id), { comment: newComment.trim() });
      const updatedComments = await commentsApi.getPostComments(parseInt(id));
      setComments(updatedComments);
      setNewComment('');
      toast.success('Izoh qo\'shildi');
    } catch (error) {
      console.error('Failed to add comment:', error);
      toast.error('Izoh qo\'shishda xatolik');
    } finally {
      setSubmitting(false);
    }
  };

  const handleReply = async (parentId: number) => {
    if (!isAuthenticated) {
      toast.error(t('loginRequired'));
      navigate('/login');
      return;
    }
    if (!id || !replyText.trim()) return;

    setSubmitting(true);
    try {
      await commentsApi.replyToComment(parseInt(id), parentId, { comment: replyText.trim() });
      const updatedComments = await commentsApi.getPostComments(parseInt(id));
      setComments(updatedComments);
      setReplyText('');
      setReplyingTo(null);
      setExpandedReplies((prev) => new Set(prev).add(parentId));
      toast.success('Javob qo\'shildi');
    } catch (error) {
      console.error('Failed to reply:', error);
      toast.error('Javob qo\'shishda xatolik');
    } finally {
      setSubmitting(false);
    }
  };

  const handleEditComment = async (commentId: number) => {
    if (!editText.trim()) return;

    setSubmitting(true);
    try {
      await commentsApi.updateComment(commentId, { comment: editText.trim() });
      const updatedComments = await commentsApi.getPostComments(parseInt(id!));
      setComments(updatedComments);
      setEditingComment(null);
      setEditText('');
      toast.success('Izoh yangilandi');
    } catch (error) {
      console.error('Failed to edit comment:', error);
      toast.error('Izohni yangilashda xatolik');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteComment = async (commentId: number) => {
    if (!confirm('Izohni o\'chirishni xohlaysizmi?')) return;

    try {
      await commentsApi.deleteComment(commentId);
      const updatedComments = await commentsApi.getPostComments(parseInt(id!));
      setComments(updatedComments);
      toast.success('Izoh o\'chirildi');
    } catch (error) {
      console.error('Failed to delete comment:', error);
      toast.error('Izohni o\'chirishda xatolik');
    }
  };

  const toggleReplies = (commentId: number) => {
    setExpandedReplies((prev) => {
      const next = new Set(prev);
      if (next.has(commentId)) {
        next.delete(commentId);
      } else {
        next.add(commentId);
      }
      return next;
    });
  };

  const renderComment = (comment: Comment, depth = 0) => {
    const isAuthor = user?.id === comment.user?.id;
    const hasReplies = comment.replies && comment.replies.length > 0;
    const repliesExpanded = expandedReplies.has(comment.id);

    return (
      <div key={comment.id} className={`${depth > 0 ? 'ml-6 md:ml-10 pl-4 border-l-2 border-border/50' : ''}`}>
        <div className="py-4">
          <div className="flex gap-3">
            <Avatar className="w-9 h-9 shrink-0">
              <AvatarImage src={comment.user?.picture || undefined} />
              <AvatarFallback className="bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white text-sm">
                {comment.user?.first_name?.[0] || comment.user?.username?.[0] || 'U'}
              </AvatarFallback>
            </Avatar>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-medium text-sm">
                  {comment.user?.first_name || comment.user?.username || 'Foydalanuvchi'}
                </span>
                <span className="text-xs text-muted-foreground">
                  {formatDate(comment.created)}
                </span>
                {comment.updated !== comment.created && (
                  <span className="text-xs text-muted-foreground">(tahrirlangan)</span>
                )}
              </div>
              
              {editingComment === comment.id ? (
                <div className="mt-2 space-y-2">
                  <Textarea
                    value={editText}
                    onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setEditText(e.target.value)}
                    className="min-h-[80px] text-sm"
                  />
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      onClick={() => handleEditComment(comment.id)}
                      disabled={submitting || !editText.trim()}
                      className="gap-1"
                    >
                      <Check className="w-3 h-3" />
                      {t('save')}
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => {
                        setEditingComment(null);
                        setEditText('');
                      }}
                      className="gap-1"
                    >
                      <X className="w-3 h-3" />
                      {t('cancel')}
                    </Button>
                  </div>
                </div>
              ) : (
                <p className="text-sm mt-1 whitespace-pre-wrap">{comment.comment}</p>
              )}
              
              {/* Actions */}
              <div className="flex items-center gap-3 mt-2">
                {isAuthenticated && depth < 3 && (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-7 px-2 text-xs gap-1"
                    onClick={() => {
                      setReplyingTo(replyingTo === comment.id ? null : comment.id);
                      setReplyText('');
                    }}
                  >
                    <Reply className="w-3 h-3" />
                    {t('reply')}
                  </Button>
                )}
                
                {hasReplies && (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-7 px-2 text-xs gap-1"
                    onClick={() => toggleReplies(comment.id)}
                  >
                    {repliesExpanded ? (
                      <>
                        <ChevronUp className="w-3 h-3" />
                        Javoblarni yashirish
                      </>
                    ) : (
                      <>
                        <ChevronDown className="w-3 h-3" />
                        {comment.replies!.length} ta javob
                      </>
                    )}
                  </Button>
                )}
                
                {isAuthor && editingComment !== comment.id && (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm" className="h-7 w-7 p-0">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem
                        onClick={() => {
                          setEditingComment(comment.id);
                          setEditText(comment.comment);
                        }}
                      >
                        <Edit3 className="w-4 h-4 mr-2" />
                        {t('edit')}
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() => handleDeleteComment(comment.id)}
                        className="text-destructive focus:text-destructive"
                      >
                        <Trash2 className="w-4 h-4 mr-2" />
                        {t('delete')}
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                )}
              </div>
              
              {/* Reply Input */}
              {replyingTo === comment.id && (
                <div className="mt-3 flex gap-2">
                  <Textarea
                    value={replyText}
                    onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setReplyText(e.target.value)}
                    placeholder="Javobingizni yozing..."
                    className="min-h-[60px] text-sm flex-1"
                  />
                  <div className="flex flex-col gap-1">
                    <Button
                      size="sm"
                      onClick={() => handleReply(comment.id)}
                      disabled={submitting || !replyText.trim()}
                      className="h-8 px-3"
                    >
                      <Send className="w-3 h-3" />
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => {
                        setReplyingTo(null);
                        setReplyText('');
                      }}
                      className="h-8 px-3"
                    >
                      <X className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
        
        {/* Nested Replies */}
        {hasReplies && repliesExpanded && (
          <div className="space-y-0">
            {comment.replies!.map((reply: Comment) => renderComment(reply, depth + 1))}
          </div>
        )}
      </div>
    );
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 relative">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-500 animate-pulse" />
            <div className="absolute inset-2 rounded-xl bg-background flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-primary animate-bounce" />
            </div>
          </div>
          <p className="text-muted-foreground">{t('loading')}</p>
        </div>
      </div>
    );
  }

  if (!post) {
    return null;
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate(-1)}
          className="shrink-0"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1 min-w-0">
          <h1 className="text-xl md:text-2xl font-bold truncate">{post.title}</h1>
        </div>
        
        <div className="flex items-center gap-2 shrink-0">
          <Button variant="ghost" size="icon" onClick={handleShare}>
            <Share2 className="w-4 h-4" />
          </Button>
          
          {user?.id === post.user?.id && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <MoreHorizontal className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem asChild>
                  <Link to={`/posts/${post.id}/edit`}>
                    <Edit3 className="w-4 h-4 mr-2" />
                    {t('edit')}
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem className="text-destructive focus:text-destructive">
                  <Trash2 className="w-4 h-4 mr-2" />
                  {t('delete')}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="space-y-6">
        {/* Post Card */}
        <Card className="border-0 shadow-xl bg-card/50 backdrop-blur-sm overflow-hidden">
          {/* Images */}
          {post.images.length > 0 && (
            <div className="relative">
              <div className="aspect-video md:aspect-[2/1] overflow-hidden bg-muted">
                <img
                  src={`http://localhost:8000/posts/images/${post.images[currentImageIndex].image}`}
                  alt={post.title}
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Image Navigation */}
              {post.images.length > 1 && (
                <>
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
                    {post.images.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`w-2 h-2 rounded-full transition-all ${
                          index === currentImageIndex
                            ? 'bg-white w-6'
                            : 'bg-white/50 hover:bg-white/75'
                        }`}
                      />
                    ))}
                  </div>
                  
                  {/* Thumbnails */}
                  <div className="absolute bottom-4 right-4 flex gap-1 max-w-[200px]">
                    {post.images.slice(0, 4).map((img, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`w-12 h-12 rounded-lg overflow-hidden ring-2 transition-all ${
                          index === currentImageIndex
                            ? 'ring-white'
                            : 'ring-transparent opacity-60 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={`http://localhost:8000/posts/images/${img.image}`}
                          alt=""
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          )}

          <CardHeader className="pb-4">
            {/* Author Info */}
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-3">
                <Avatar className="w-12 h-12 ring-2 ring-border">
                  <AvatarImage src={post.user?.picture || undefined} />
                  <AvatarFallback className="bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white">
                    {post.user?.first_name?.[0] || post.user?.username?.[0] || 'U'}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold">
                    {post.user?.first_name && post.user?.last_name
                      ? `${post.user.first_name} ${post.user.last_name}`
                      : post.user?.username}
                  </p>
                  <p className="text-sm text-muted-foreground flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {formatDate(post.created)}
                  </p>
                </div>
              </div>
              
              {/* Stats */}
              <div className="flex items-center gap-4">
                <button
                  onClick={handleLike}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all ${
                    liked
                      ? 'bg-rose-500/10 text-rose-500'
                      : 'bg-muted hover:bg-muted/80 text-muted-foreground'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${liked ? 'fill-current' : ''}`} />
                  <span className="text-sm font-medium">{likeCount}</span>
                </button>
                
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <MessageCircle className="w-4 h-4" />
                  <span className="text-sm">{comments.length}</span>
                </div>
                
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <Eye className="w-4 h-4" />
                  <span className="text-sm">{post.views_count}</span>
                </div>
              </div>
            </div>
          </CardHeader>

          <CardContent className="pt-0">
            {/* Post Content */}
            <div 
              className="prose prose-sm md:prose dark:prose-invert max-w-none"
              dangerouslySetInnerHTML={{ __html: post.text.replace(/\n/g, '<br/>') }}
            />
          </CardContent>
        </Card>

        {/* Comments Section */}
        <Card className="border-0 shadow-xl bg-card/50 backdrop-blur-sm">
          <CardHeader className="pb-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary" />
              <h2 className="text-lg font-semibold">
                {t('comments')} ({comments.length})
              </h2>
            </div>
          </CardHeader>
          
          <CardContent className="pt-0 space-y-4">
            {/* New Comment Input */}
            <div className="flex gap-3">
              <Avatar className="w-9 h-9 shrink-0">
                <AvatarImage src={user?.picture || undefined} />
                <AvatarFallback className="bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white text-sm">
                  {user?.first_name?.[0] || user?.username?.[0] || '?'}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 space-y-2">
                <Textarea
                  value={newComment}
                  onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setNewComment(e.target.value)}
                  placeholder={isAuthenticated ? t('writeComment') : t('loginRequired')}
                  disabled={!isAuthenticated}
                  className="min-h-[80px]"
                />
                <div className="flex justify-end">
                  <Button
                    onClick={handleSubmitComment}
                    disabled={submitting || !newComment.trim() || !isAuthenticated}
                    className="gap-2"
                  >
                    {submitting ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Send className="w-4 h-4" />
                    )}
                    {t('send')}
                  </Button>
                </div>
              </div>
            </div>

            {/* Comments List */}
            <div className="border-t border-border/50 pt-4">
              {comments.length === 0 ? (
                <div className="text-center py-8">
                  <MessageCircle className="w-12 h-12 mx-auto mb-3 text-muted-foreground/30" />
                  <p className="text-muted-foreground">{t('noComments')}</p>
                  <p className="text-sm text-muted-foreground/70 mt-1">
                    Birinchi bo'lib izoh qoldiring!
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-border/50">
                  {comments.map((comment) => renderComment(comment))}
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
