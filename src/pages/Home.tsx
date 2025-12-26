import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAppSelector } from '@/hooks';
import { postsApi } from '@/api';
import type { PostList } from '@/types';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Sparkles,
  ArrowRight,
  Heart,
  MessageCircle,
  Eye,
  Zap,
  Shield,
  Globe,
  TrendingUp,
  Calendar,
  FileText,
} from 'lucide-react';

export default function Home() {
  const { t } = useTranslation();
  const { isAuthenticated } = useAppSelector((state) => state.auth);
  const [posts, setPosts] = useState<PostList[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const data = await postsApi.getPosts(0, 6);
        setPosts(data);
      } catch (error) {
        console.error('Failed to fetch posts:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('uz-UZ', {
      month: 'short',
      day: 'numeric',
    });
  };

  const features = [
    {
      icon: Zap,
      title: 'Tez va samarali',
      description: 'Zamonaviy texnologiyalar yordamida tezkor va silliq foydalanuvchi tajribasi',
    },
    {
      icon: Shield,
      title: 'Xavfsiz',
      description: 'Sizning ma\'lumotlaringiz eng yuqori darajadagi xavfsizlik bilan himoyalangan',
    },
    {
      icon: Globe,
      title: 'Ko\'p tilli',
      description: 'O\'zbek, ingliz va rus tillarida foydalanish imkoniyati',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden">
          {/* Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-violet-600/20 via-background to-fuchsia-600/20" />
          <div className="absolute inset-0 bg-grid-white/5" />
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 md:pt-28 md:pb-32">
            <div className="text-center max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Sparkles className="w-4 h-4" />
                <span>O'z fikrlaringizni dunyo bilan ulashing</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                <span className="bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 bg-clip-text text-transparent">
                  PostHub
                </span>
                {' '}— Sizning blog platformangiz
              </h1>
              
              <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                PostHub bilan o'z g'oyalaringizni, hikoyalaringizni va tajribalaringizni 
                dunyo bilan baham ko'ring. Zamonaviy va qulay platforma.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                {isAuthenticated ? (
                  <Link to="/dashboard">
                    <Button size="lg" className="gap-2 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-700 hover:to-fuchsia-700 shadow-lg shadow-violet-500/25 px-8">
                      {t('dashboard')}
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                ) : (
                  <>
                    <Link to="/register">
                      <Button size="lg" className="gap-2 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-700 hover:to-fuchsia-700 shadow-lg shadow-violet-500/25 px-8">
                        Boshlash
                        <ArrowRight className="w-4 h-4" />
                      </Button>
                    </Link>
                    <Link to="/login">
                      <Button size="lg" variant="outline" className="px-8">
                        {t('login')}
                      </Button>
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
          
          {/* Decorative elements */}
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        </section>

        {/* Features */}
        <section className="py-16 md:py-24 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                Nega PostHub?
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Eng zamonaviy texnologiyalar va yaxshi foydalanuvchi tajribasi
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {features.map((feature, index) => (
                <Card key={index} className="border-0 shadow-lg bg-card/50 backdrop-blur-sm hover:shadow-xl transition-shadow">
                  <CardContent className="pt-6">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center mb-4 shadow-lg shadow-violet-500/20">
                      <feature.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground text-sm">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Recent Posts */}
        <section className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-12">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold mb-2 flex items-center gap-2">
                  <TrendingUp className="w-7 h-7 text-primary" />
                  So'nggi postlar
                </h2>
                <p className="text-muted-foreground">
                  Eng yangi va qiziqarli postlarni ko'ring
                </p>
              </div>
              <Link to="/posts">
                <Button variant="outline" className="gap-2">
                  Barchasi
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3].map((i) => (
                  <Card key={i} className="border-0 shadow-lg bg-card/50 animate-pulse">
                    <div className="aspect-video bg-muted" />
                    <CardContent className="pt-4">
                      <div className="h-5 bg-muted rounded w-3/4 mb-3" />
                      <div className="h-4 bg-muted rounded w-1/2" />
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : posts.length === 0 ? (
              <div className="text-center py-16">
                <FileText className="w-16 h-16 mx-auto mb-4 text-muted-foreground/30" />
                <h3 className="text-lg font-semibold mb-2">Hali postlar yo'q</h3>
                <p className="text-muted-foreground mb-6">
                  Birinchi post yarating va uni boshqalar bilan ulashing!
                </p>
                {isAuthenticated ? (
                  <Link to="/posts/new">
                    <Button className="gap-2">
                      <Sparkles className="w-4 h-4" />
                      Yangi post yaratish
                    </Button>
                  </Link>
                ) : (
                  <Link to="/register">
                    <Button className="gap-2">
                      Ro'yxatdan o'tish
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {posts.map((post) => (
                  <Link key={post.id} to={`/posts/${post.id}`}>
                    <Card className="group h-full border-0 shadow-lg bg-card/50 backdrop-blur-sm overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                      <div className="aspect-video relative overflow-hidden bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20">
                        {post.images[0] ? (
                          <img
                            src={`http://localhost:8000/posts/images/${post.images[0].image}`}
                            alt={post.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <FileText className="w-12 h-12 text-muted-foreground/30" />
                          </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                        
                        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                          <div className="flex items-center gap-3 text-white text-sm">
                            <span className="flex items-center gap-1">
                              <Heart className="w-3.5 h-3.5" />
                              {post.likes_count}
                            </span>
                            <span className="flex items-center gap-1">
                              <MessageCircle className="w-3.5 h-3.5" />
                              {post.comments_count}
                            </span>
                            <span className="flex items-center gap-1">
                              <Eye className="w-3.5 h-3.5" />
                              {post.views_count}
                            </span>
                          </div>
                        </div>
                      </div>

                      <CardContent className="p-4">
                        <h3 className="font-semibold text-base mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                          {post.title}
                        </h3>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Avatar className="w-6 h-6">
                              <AvatarImage src={post.user?.picture || undefined} />
                              <AvatarFallback className="bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white text-xs">
                                {post.user?.first_name?.[0] || post.user?.username?.[0] || 'U'}
                              </AvatarFallback>
                            </Avatar>
                            <span className="text-xs text-muted-foreground truncate max-w-[100px]">
                              {post.user?.first_name || post.user?.username}
                            </span>
                          </div>
                          <span className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Calendar className="w-3 h-3" />
                            {formatDate(post.created)}
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* CTA Section */}
        {!isAuthenticated && (
          <section className="py-16 md:py-24 bg-gradient-to-br from-violet-600 via-purple-600 to-fuchsia-600 text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-grid-white/10" />
            <div className="relative max-w-3xl mx-auto text-center px-4">
              <h2 className="text-2xl md:text-4xl font-bold mb-4">
                Sizning hikoyangiz biz uchun muhim
              </h2>
              <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">
                Hoziroq ro'yxatdan o'ting va o'z g'oyalaringizni dunyo bilan ulashing. 
                Bu mutlaqo bepul!
              </p>
              <Link to="/register">
                <Button size="lg" variant="secondary" className="gap-2 px-8 shadow-lg">
                  Bepul boshlash
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
