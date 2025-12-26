import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAppSelector, useWebSocket, type WSNotification } from '@/hooks';
import { postsApi } from '@/api';
import type { UserStats, PostList } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { 
  FileText, 
  Heart, 
  MessageCircle, 
  Eye, 
  Plus, 
  TrendingUp,
  Calendar,
  ArrowRight,
  Sparkles,
  Bell,
} from 'lucide-react';

const COLORS = ['#8b5cf6', '#ec4899', '#f59e0b', '#10b981'];

export default function Dashboard() {
  const { t } = useTranslation();
  const { user } = useAppSelector((state) => state.auth);
  const [stats, setStats] = useState<UserStats | null>(null);
  const [recentPosts, setRecentPosts] = useState<PostList[]>([]);
  const [loading, setLoading] = useState(true);
  const [notifications, setNotifications] = useState<WSNotification[]>([]);

  // WebSocket for real-time notifications
  const handleNotification = useCallback((notification: WSNotification) => {
    setNotifications(prev => [notification, ...prev].slice(0, 10));
    
    // Show toast notification
    if (notification.type === 'new_post') {
      toast.info(notification.data.message, {
        description: `${notification.data.author} yangi post yaratdi`,
        action: {
          label: "Ko'rish",
          onClick: () => window.location.href = `/posts/${notification.data.post_id}`,
        },
      });
    } else if (notification.type === 'new_comment') {
      toast.info(notification.data.message, {
        description: notification.data.preview,
        action: {
          label: "Ko'rish",
          onClick: () => window.location.href = `/posts/${notification.data.post_id}`,
        },
      });
    } else if (notification.type === 'new_like') {
      toast.success(notification.data.message);
    }
  }, []);

  useWebSocket(handleNotification);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsData, postsData] = await Promise.all([
          postsApi.getStats(),
          postsApi.getMyPosts(0, 5),
        ]);
        setStats(statsData);
        setRecentPosts(postsData);
      } catch (error) {
        console.error('Failed to fetch dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('uz-UZ', {
      month: 'short',
      day: 'numeric',
    });
  };

  // Chart data
  const pieData = [
    { name: t('totalPosts'), value: stats?.posts_count || 0 },
    { name: t('totalLikes'), value: stats?.total_likes || 0 },
    { name: t('totalComments'), value: stats?.total_comments || 0 },
    { name: t('totalViews'), value: stats?.total_views || 0 },
  ];

  const areaData = recentPosts.map((post) => ({
    name: formatDate(post.created),
    likes: post.likes_count,
    comments: post.comments_count,
    views: post.views_count,
  })).reverse();

  const statCards = [
    {
      title: t('totalPosts'),
      value: stats?.posts_count || 0,
      icon: FileText,
      gradient: 'from-violet-500 to-purple-600',
      bgGradient: 'from-violet-500/10 to-purple-600/10',
    },
    {
      title: t('totalLikes'),
      value: stats?.total_likes || 0,
      icon: Heart,
      gradient: 'from-pink-500 to-rose-600',
      bgGradient: 'from-pink-500/10 to-rose-600/10',
    },
    {
      title: t('totalComments'),
      value: stats?.total_comments || 0,
      icon: MessageCircle,
      gradient: 'from-amber-500 to-orange-600',
      bgGradient: 'from-amber-500/10 to-orange-600/10',
    },
    {
      title: t('totalViews'),
      value: stats?.total_views || 0,
      icon: Eye,
      gradient: 'from-emerald-500 to-teal-600',
      bgGradient: 'from-emerald-500/10 to-teal-600/10',
    },
  ];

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

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-violet-600 via-purple-600 to-fuchsia-600 p-6 md:p-8 text-white">
        <div className="absolute inset-0 bg-grid-white/10" />
        <div className="relative z-10 flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-5 h-5" />
              <span className="text-white/80 text-sm font-medium">{t('dashboard')}</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold mb-2">
              {t('welcome')}, {user?.first_name || user?.username}! 👋
            </h1>
            <p className="text-white/70 max-w-xl text-sm md:text-base">
              Sizning kontentingiz statistikasi va so'nggi postlaringizni bu yerda ko'rishingiz mumkin.
            </p>
          </div>
          
          {/* Notifications Badge */}
          {notifications.length > 0 && (
            <div className="relative">
              <Bell className="w-6 h-6 text-white/80" />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 rounded-full text-[10px] font-bold flex items-center justify-center">
                {notifications.length}
              </span>
            </div>
          )}
        </div>
        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat) => (
          <Card 
            key={stat.title} 
            className={`relative overflow-hidden border-0 bg-gradient-to-br ${stat.bgGradient} backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:shadow-lg`}
          >
            <CardContent className="p-4 md:p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs md:text-sm font-medium text-muted-foreground mb-1">
                    {stat.title}
                  </p>
                  <p className="text-2xl md:text-3xl font-bold">
                    {stat.value.toLocaleString()}
                  </p>
                </div>
                <div className={`p-2 md:p-3 rounded-xl bg-gradient-to-br ${stat.gradient} shadow-lg`}>
                  <stat.icon className="w-4 h-4 md:w-5 md:h-5 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Area Chart */}
        <Card className="lg:col-span-2 border-0 shadow-lg bg-card/50 backdrop-blur-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              Faollik statistikasi
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={areaData}>
                  <defs>
                    <linearGradient id="colorLikes" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))', 
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px'
                    }} 
                  />
                  <Area type="monotone" dataKey="likes" stroke="#8b5cf6" fillOpacity={1} fill="url(#colorLikes)" />
                  <Area type="monotone" dataKey="views" stroke="#10b981" fillOpacity={1} fill="url(#colorViews)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Pie Chart */}
        <Card className="border-0 shadow-lg bg-card/50 backdrop-blur-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary" />
              Umumiy statistika
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {pieData.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))', 
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px'
                    }} 
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-4">
              {pieData.map((item, index) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: COLORS[index] }}
                  />
                  <span className="text-xs text-muted-foreground truncate">{item.name}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Posts & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Posts */}
        <Card className="lg:col-span-2 border-0 shadow-lg bg-card/50 backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-lg flex items-center gap-2">
              <FileText className="w-5 h-5 text-primary" />
              {t('recentPosts')}
            </CardTitle>
            <Link to="/posts">
              <Button variant="ghost" size="sm" className="gap-1 text-xs">
                Barchasi <ArrowRight className="w-3 h-3" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            {recentPosts.length === 0 ? (
              <div className="text-center py-8">
                <FileText className="w-12 h-12 mx-auto mb-3 text-muted-foreground/50" />
                <p className="text-muted-foreground mb-4">{t('noPosts')}</p>
                <Link to="/posts/new">
                  <Button className="gap-2" size="sm">
                    <Plus className="w-4 h-4" />
                    {t('createFirstPost')}
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {recentPosts.map((post) => (
                  <Link
                    key={post.id}
                    to={`/posts/${post.id}`}
                    className="flex items-center gap-3 p-3 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors group"
                  >
                    {post.images[0] ? (
                      <img
                        src={`http://localhost:8000/posts/images/${post.images[0].image}`}
                        alt={post.title}
                        className="w-12 h-12 rounded-lg object-cover"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20 flex items-center justify-center">
                        <FileText className="w-5 h-5 text-muted-foreground" />
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-sm truncate group-hover:text-primary transition-colors">
                        {post.title}
                      </h3>
                      <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {formatDate(post.created)}
                        </span>
                        <span className="flex items-center gap-1">
                          <Heart className="w-3 h-3" />
                          {post.likes_count}
                        </span>
                        <span className="flex items-center gap-1">
                          <Eye className="w-3 h-3" />
                          {post.views_count}
                        </span>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </Link>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick Actions & Profile */}
        <Card className="border-0 shadow-lg bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary" />
              {t('quickActions')}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Link to="/posts/new" className="block">
              <Button className="w-full justify-start gap-3 h-12 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-700 hover:to-fuchsia-700 text-white shadow-lg shadow-violet-500/25">
                <Plus className="w-5 h-5" />
                {t('createNewPost')}
              </Button>
            </Link>
            <Link to="/posts" className="block">
              <Button variant="outline" className="w-full justify-start gap-3 h-12">
                <FileText className="w-5 h-5" />
                {t('myPosts')}
              </Button>
            </Link>
            
            <div className="pt-4 border-t border-border/50">
              <h4 className="text-sm font-medium text-muted-foreground mb-3">
                {t('profileInfo')}
              </h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">{t('username')}</span>
                  <Badge variant="secondary">{user?.username}</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">{t('email')}</span>
                  <span className="text-foreground truncate max-w-[140px] text-xs">
                    {user?.email}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">{t('status')}</span>
                  <Badge className="bg-emerald-500/10 text-emerald-500 border-emerald-500/20">
                    {t('active')}
                  </Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
