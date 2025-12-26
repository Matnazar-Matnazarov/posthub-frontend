import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  uz: {
    translation: {
      // Navigation
      home: "Bosh sahifa",
      dashboard: "Dashboard",
      posts: "Postlar",
      newPost: "Yangi post",
      login: "Kirish",
      register: "Ro'yxatdan o'tish",
      logout: "Chiqish",
      profile: "Profil",
      
      // Dashboard
      welcome: "Xush kelibsiz",
      totalPosts: "Jami postlar",
      totalLikes: "Jami likelar",
      totalComments: "Jami izohlar",
      totalViews: "Jami ko'rishlar",
      recentPosts: "So'nggi postlar",
      quickActions: "Tezkor amallar",
      createNewPost: "Yangi post yaratish",
      myPosts: "Mening postlarim",
      profileInfo: "Profil ma'lumotlari",
      username: "Username",
      email: "Email",
      status: "Status",
      active: "Faol",
      
      // Posts
      allPosts: "Barcha postlar",
      noPosts: "Postlar topilmadi",
      createFirstPost: "Birinchi postni yarating",
      loading: "Yuklanmoqda...",
      
      // Post Detail
      comments: "Izohlar",
      noComments: "Hali izohlar yo'q",
      writeComment: "Izoh yozing...",
      send: "Yuborish",
      reply: "Javob",
      edit: "Tahrirlash",
      delete: "O'chirish",
      save: "Saqlash",
      cancel: "Bekor qilish",
      share: "Ulashish",
      linkCopied: "Havola nusxalandi",
      back: "Orqaga",
      
      // Create Post
      createPost: "Yangi post yaratish",
      postName: "Post nomi",
      postTitle: "Sarlavha",
      postContent: "Matn",
      images: "Rasmlar",
      uploadImages: "Rasm yuklash",
      create: "Yaratish",
      saving: "Saqlanmoqda...",
      
      // Auth
      loginTitle: "Tizimga kirish",
      registerTitle: "Ro'yxatdan o'tish",
      password: "Parol",
      confirmPassword: "Parolni tasdiqlang",
      firstName: "Ism",
      lastName: "Familiya",
      alreadyHaveAccount: "Hisobingiz bormi?",
      noAccount: "Hisobingiz yo'qmi?",
      
      // Notifications
      newPostNotification: "Yangi post",
      newCommentNotification: "Yangi izoh",
      newLikeNotification: "Yangi like",
      
      // Theme
      theme: "Mavzu",
      light: "Yorug'",
      dark: "Qorong'u",
      system: "Tizim",
      
      // Language
      language: "Til",
      
      // Footer
      allRightsReserved: "Barcha huquqlar himoyalangan",
      madeWith: "bilan O'zbekistonda yaratilgan",
      
      // Errors
      error: "Xatolik",
      notFound: "Topilmadi",
      unauthorized: "Ruxsat yo'q",
      loginRequired: "Tizimga kirish talab qilinadi",
    }
  },
  en: {
    translation: {
      // Navigation
      home: "Home",
      dashboard: "Dashboard",
      posts: "Posts",
      newPost: "New Post",
      login: "Login",
      register: "Register",
      logout: "Logout",
      profile: "Profile",
      
      // Dashboard
      welcome: "Welcome",
      totalPosts: "Total Posts",
      totalLikes: "Total Likes",
      totalComments: "Total Comments",
      totalViews: "Total Views",
      recentPosts: "Recent Posts",
      quickActions: "Quick Actions",
      createNewPost: "Create New Post",
      myPosts: "My Posts",
      profileInfo: "Profile Info",
      username: "Username",
      email: "Email",
      status: "Status",
      active: "Active",
      
      // Posts
      allPosts: "All Posts",
      noPosts: "No posts found",
      createFirstPost: "Create your first post",
      loading: "Loading...",
      
      // Post Detail
      comments: "Comments",
      noComments: "No comments yet",
      writeComment: "Write a comment...",
      send: "Send",
      reply: "Reply",
      edit: "Edit",
      delete: "Delete",
      save: "Save",
      cancel: "Cancel",
      share: "Share",
      linkCopied: "Link copied",
      back: "Back",
      
      // Create Post
      createPost: "Create New Post",
      postName: "Post Name",
      postTitle: "Title",
      postContent: "Content",
      images: "Images",
      uploadImages: "Upload Images",
      create: "Create",
      saving: "Saving...",
      
      // Auth
      loginTitle: "Login",
      registerTitle: "Register",
      password: "Password",
      confirmPassword: "Confirm Password",
      firstName: "First Name",
      lastName: "Last Name",
      alreadyHaveAccount: "Already have an account?",
      noAccount: "Don't have an account?",
      
      // Notifications
      newPostNotification: "New Post",
      newCommentNotification: "New Comment",
      newLikeNotification: "New Like",
      
      // Theme
      theme: "Theme",
      light: "Light",
      dark: "Dark",
      system: "System",
      
      // Language
      language: "Language",
      
      // Footer
      allRightsReserved: "All rights reserved",
      madeWith: "Made with love in Uzbekistan",
      
      // Errors
      error: "Error",
      notFound: "Not Found",
      unauthorized: "Unauthorized",
      loginRequired: "Login required",
    }
  },
  ru: {
    translation: {
      // Navigation
      home: "Главная",
      dashboard: "Панель",
      posts: "Посты",
      newPost: "Новый пост",
      login: "Войти",
      register: "Регистрация",
      logout: "Выйти",
      profile: "Профиль",
      
      // Dashboard
      welcome: "Добро пожаловать",
      totalPosts: "Всего постов",
      totalLikes: "Всего лайков",
      totalComments: "Всего комментариев",
      totalViews: "Всего просмотров",
      recentPosts: "Последние посты",
      quickActions: "Быстрые действия",
      createNewPost: "Создать новый пост",
      myPosts: "Мои посты",
      profileInfo: "Информация профиля",
      username: "Имя пользователя",
      email: "Email",
      status: "Статус",
      active: "Активен",
      
      // Posts
      allPosts: "Все посты",
      noPosts: "Посты не найдены",
      createFirstPost: "Создайте свой первый пост",
      loading: "Загрузка...",
      
      // Post Detail
      comments: "Комментарии",
      noComments: "Пока нет комментариев",
      writeComment: "Напишите комментарий...",
      send: "Отправить",
      reply: "Ответить",
      edit: "Редактировать",
      delete: "Удалить",
      save: "Сохранить",
      cancel: "Отмена",
      share: "Поделиться",
      linkCopied: "Ссылка скопирована",
      back: "Назад",
      
      // Create Post
      createPost: "Создать новый пост",
      postName: "Название поста",
      postTitle: "Заголовок",
      postContent: "Содержание",
      images: "Изображения",
      uploadImages: "Загрузить изображения",
      create: "Создать",
      saving: "Сохранение...",
      
      // Auth
      loginTitle: "Вход",
      registerTitle: "Регистрация",
      password: "Пароль",
      confirmPassword: "Подтвердите пароль",
      firstName: "Имя",
      lastName: "Фамилия",
      alreadyHaveAccount: "Уже есть аккаунт?",
      noAccount: "Нет аккаунта?",
      
      // Notifications
      newPostNotification: "Новый пост",
      newCommentNotification: "Новый комментарий",
      newLikeNotification: "Новый лайк",
      
      // Theme
      theme: "Тема",
      light: "Светлая",
      dark: "Тёмная",
      system: "Системная",
      
      // Language
      language: "Язык",
      
      // Footer
      allRightsReserved: "Все права защищены",
      madeWith: "Сделано с любовью в Узбекистане",
      
      // Errors
      error: "Ошибка",
      notFound: "Не найдено",
      unauthorized: "Нет доступа",
      loginRequired: "Требуется вход",
    }
  }
};

// Get saved language from localStorage
const savedLanguage = typeof window !== 'undefined' 
  ? localStorage.getItem('language') || 'uz' 
  : 'uz';

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: savedLanguage,
    fallbackLng: 'uz',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
