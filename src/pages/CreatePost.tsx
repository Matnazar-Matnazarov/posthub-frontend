import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { postsApi } from '@/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import DOMPurify from 'dompurify';
import {
  ArrowLeft,
  Upload,
  Image as ImageIcon,
  FileText,
  Loader2,
  Sparkles,
  Trash2,
} from 'lucide-react';

export default function CreatePost() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [name, setName] = useState('');
  const [title, setTitle] = useState('');
  const [text, setText] = useState('');
  const [images, setImages] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  // Cleanup previews on unmount
  useEffect(() => {
    return () => {
      previews.forEach((url) => URL.revokeObjectURL(url));
    };
  }, []);

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    // Validate file types
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
    const validFiles = files.filter((file) => validTypes.includes(file.type));
    
    if (validFiles.length !== files.length) {
      toast.error('Faqat rasm fayllari (jpg, png, gif, webp) ruxsat etilgan');
    }

    // Validate file size (max 10MB each)
    const maxSize = 10 * 1024 * 1024;
    const validSizeFiles = validFiles.filter((file) => file.size <= maxSize);
    
    if (validSizeFiles.length !== validFiles.length) {
      toast.error('Har bir rasm 10MB dan kichik bo\'lishi kerak');
    }

    // Create previews
    const newPreviews = validSizeFiles.map((file) => URL.createObjectURL(file));
    setPreviews((prev) => [...prev, ...newPreviews]);
    setImages((prev) => [...prev, ...validSizeFiles]);
    
    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleRemoveImage = (index: number) => {
    URL.revokeObjectURL(previews[index]);
    setPreviews((prev) => prev.filter((_, i) => i !== index));
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name.trim() || !title.trim() || !text.trim()) {
      toast.error('Barcha maydonlarni to\'ldiring');
      return;
    }

    // Sanitize HTML content
    const sanitizedText = DOMPurify.sanitize(text.trim(), {
      ALLOWED_TAGS: ['p', 'br', 'strong', 'em', 'u', 's', 'h1', 'h2', 'h3', 'h4', 'ul', 'ol', 'li', 'blockquote', 'a', 'code', 'pre'],
      ALLOWED_ATTR: ['href', 'target', 'rel'],
    });

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('name', name.trim());
      formData.append('title', title.trim());
      formData.append('text', sanitizedText);
      
      images.forEach((image) => {
        formData.append('images', image);
      });

      const newPost = await postsApi.createPost(formData);
      toast.success('Post muvaffaqiyatli yaratildi!');
      navigate(`/posts/${newPost.id}`);
    } catch (error) {
      console.error('Failed to create post:', error);
      toast.error('Post yaratishda xatolik yuz berdi');
    } finally {
      setLoading(false);
    }
  };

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
        <div>
          <h1 className="text-xl md:text-2xl font-bold flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-primary" />
            {t('createPost')}
          </h1>
          <p className="text-muted-foreground text-sm mt-0.5">
            O'z fikrlaringizni dunyo bilan ulashing
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Main Content */}
        <Card className="border-0 shadow-lg bg-card/50 backdrop-blur-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-base flex items-center gap-2">
              <FileText className="w-5 h-5 text-primary" />
              Post ma'lumotlari
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  {t('postName')} *
                </label>
                <Input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Masalan: tech-tips"
                  className="bg-background"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  URL uchun ishlatiladigan qisqa nom
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  {t('postTitle')} *
                </label>
                <Input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Postingiz sarlavhasi"
                  className="bg-background"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                {t('postContent')} *
              </label>
              <Textarea
                value={text}
                onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setText(e.target.value)}
                placeholder="Postingiz matnini yozing... Markdown formatini qo'llab-quvvatlaydi"
                className="min-h-[250px] bg-background resize-none font-mono text-sm"
              />
              <div className="flex justify-between items-center mt-1">
                <p className="text-xs text-muted-foreground">
                  Markdown formatini qo'llab-quvvatlaydi
                </p>
                <p className="text-xs text-muted-foreground">
                  {text.length} belgi
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Images */}
        <Card className="border-0 shadow-lg bg-card/50 backdrop-blur-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-base flex items-center gap-2">
              <ImageIcon className="w-5 h-5 text-primary" />
              {t('images')}
              {images.length > 0 && (
                <span className="text-sm font-normal text-muted-foreground ml-1">
                  ({images.length} ta rasm)
                </span>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleImageSelect}
              className="hidden"
            />

            {/* Image Previews */}
            {previews.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mb-4">
                {previews.map((preview, index) => (
                  <div
                    key={index}
                    className="relative aspect-square rounded-xl overflow-hidden bg-muted group"
                  >
                    <img
                      src={preview}
                      alt={`Preview ${index + 1}`}
                      className="w-full h-full object-cover transition-transform group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors" />
                    <button
                      type="button"
                      onClick={() => handleRemoveImage(index)}
                      className="absolute top-2 right-2 w-8 h-8 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-destructive/90"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    <div className="absolute bottom-2 left-2 px-2 py-1 rounded bg-black/60 text-white text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                      {(images[index].size / 1024 / 1024).toFixed(1)} MB
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Upload Button */}
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="w-full border-2 border-dashed border-border/50 rounded-xl p-6 text-center hover:border-primary/50 hover:bg-primary/5 transition-colors"
            >
              <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
              <p className="text-sm font-medium mb-1">
                {t('uploadImages')}
              </p>
              <p className="text-xs text-muted-foreground">
                JPG, PNG, GIF yoki WebP (har biri max 10MB)
              </p>
            </button>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => navigate(-1)}
            disabled={loading}
          >
            {t('cancel')}
          </Button>
          <Button
            type="submit"
            disabled={loading || !name.trim() || !title.trim() || !text.trim()}
            className="gap-2 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-700 hover:to-fuchsia-700 min-w-[120px]"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                {t('saving')}
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                {t('create')}
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
