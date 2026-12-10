import { LanguageCode } from '../types';

export interface Translations {
  appName: string;
  tagline: string;
  feed: string;
  discover: string;
  create: string;
  aiStudio: string;
  inbox: string;
  profile: string;
  like: string;
  likes: string;
  comment: string;
  comments: string;
  share: string;
  shares: string;
  follow: string;
  following: string;
  followers: string;
  videoDuration: string;
  imageToVideo: string;
  aiCaptions: string;
  generateCaption: string;
  selectLanguage: string;
  publishVideo: string;
  promptPlaceholder: string;
  motionStyle: string;
  audioTrack: string;
  durationLabel: string;
  trendingHashtags: string;
  trendingSounds: string;
  searchPlaceholder: string;
  editProfile: string;
  myVideos: string;
  likedVideos: string;
  drafts: string;
  notifications: string;
  copyLink: string;
  linkCopied: string;
  downloadVideo: string;
  seconds: string;
  generating: string;
  generatedSuccess: string;
  aiCaptionResult: string;
  hindi: string;
  english: string;
  chinese: string;
  russian: string;
  writeComment: string;
  post: string;
  noComments: string;
  views: string;
  creatorStats: string;
  bioDefault: string;
}

export const translations: Record<LanguageCode, Translations> = {
  en: {
    appName: 'Zippy',
    tagline: 'Short Videos & AI Magic',
    feed: 'Feed',
    discover: 'Discover',
    create: 'Create',
    aiStudio: 'AI Studio',
    inbox: 'Inbox',
    profile: 'Profile',
    like: 'Like',
    likes: 'Likes',
    comment: 'Comment',
    comments: 'Comments',
    share: 'Share',
    shares: 'Shares',
    follow: 'Follow',
    following: 'Following',
    followers: 'Followers',
    videoDuration: 'Duration',
    imageToVideo: 'Image-to-Video AI',
    aiCaptions: 'AI Captions Generator',
    generateCaption: 'Generate AI Captions',
    selectLanguage: 'Language',
    publishVideo: 'Publish Video',
    promptPlaceholder: 'Describe your video concept or caption topic...',
    motionStyle: 'Motion Style',
    audioTrack: 'Background Beat',
    durationLabel: 'Video Length (8–60s)',
    trendingHashtags: 'Trending Hashtags',
    trendingSounds: 'Popular Sounds',
    searchPlaceholder: 'Search creators, sounds, or hashtags...',
    editProfile: 'Edit Profile',
    myVideos: 'Videos',
    likedVideos: 'Liked',
    drafts: 'Drafts',
    notifications: 'Notifications',
    copyLink: 'Copy Link',
    linkCopied: 'Link copied to clipboard!',
    downloadVideo: 'Download Video',
    seconds: 'sec',
    generating: 'Generating AI Video...',
    generatedSuccess: 'Video generated successfully!',
    aiCaptionResult: 'AI Multilingual Caption',
    hindi: 'हिंदी (Hindi)',
    english: 'English',
    chinese: '中文 (Chinese)',
    russian: 'Русский (Russian)',
    writeComment: 'Add a comment...',
    post: 'Post',
    noComments: 'No comments yet. Be the first to comment!',
    views: 'views',
    creatorStats: 'Creator Analytics',
    bioDefault: 'Creating short AI videos & magical moments 🚀 | Zippy Creator',
  },
  hi: {
    appName: 'जिप्पी (Zippy)',
    tagline: 'शॉर्ट वीडियो और एआई जादू',
    feed: 'फ़ीड',
    discover: 'खोजें',
    create: 'बनाएं',
    aiStudio: 'एआई स्टूडियो',
    inbox: 'इनबॉक्स',
    profile: 'प्रोफ़ाइल',
    like: 'पसंद',
    likes: 'लाइक',
    comment: 'टिप्पणी',
    comments: 'टिप्पणियां',
    share: 'शेयर',
    shares: 'शेयर',
    follow: 'फ़ॉलो करें',
    following: 'फ़ॉलो कर रहे हैं',
    followers: 'फ़ॉलोअर्स',
    videoDuration: 'अवधि',
    imageToVideo: 'इमेज-टू-वीडियो एआई',
    aiCaptions: 'एआई कैप्शन जनरेटर',
    generateCaption: 'एआई कैप्शन बनाएं',
    selectLanguage: 'भाषा',
    publishVideo: 'वीडियो प्रकाशित करें',
    promptPlaceholder: 'अपने वीडियो अवधारणा या कैप्शन विषय का वर्णन करें...',
    motionStyle: 'मोशन स्टाइल',
    audioTrack: 'बैकग्राउंड संगीत',
    durationLabel: 'वीडियो लंबाई (8–60s)',
    trendingHashtags: 'ट्रेंडिंग हैशटैग',
    trendingSounds: 'लोकप्रिय संगीत',
    searchPlaceholder: 'क्रिएटर्स, संगीत या हैशटैग खोजें...',
    editProfile: 'प्रोफ़ाइल संपादित करें',
    myVideos: 'मेरे वीडियो',
    likedVideos: 'पसंद किए गए',
    drafts: 'ड्राफ्ट',
    notifications: 'सूचनाएं',
    copyLink: 'लिंक कॉपी करें',
    linkCopied: 'लिंक क्लिपबोर्ड पर कॉपी हो गया!',
    downloadVideo: 'वीडियो डाउनलोड करें',
    seconds: 'सेकंड',
    generating: 'एआई वीडियो बन रहा है...',
    generatedSuccess: 'वीडियो सफलतापूर्वक बन गया!',
    aiCaptionResult: 'एआई बहुभाषी कैप्शन',
    hindi: 'हिंदी (Hindi)',
    english: 'English',
    chinese: '中文 (Chinese)',
    russian: 'Русский (Russian)',
    writeComment: 'टिप्पणी जोड़ें...',
    post: 'पोस्ट करें',
    noComments: 'अभी तक कोई टिप्पणी नहीं। पहली टिप्पणी करें!',
    views: 'व्यूज़',
    creatorStats: 'क्रिएटर आंकड़े',
    bioDefault: 'एआई शॉर्ट वीडियो और जादुई पल बना रहे हैं 🚀 | जिप्पी क्रिएटर',
  },
  zh: {
    appName: 'Zippy',
    tagline: '短视频与 AI 魔法',
    feed: '推荐',
    discover: '探索',
    create: '创作',
    aiStudio: 'AI 工作室',
    inbox: '消息',
    profile: '我的',
    like: '赞',
    likes: '获赞',
    comment: '评论',
    comments: '条评论',
    share: '分享',
    shares: '次分享',
    follow: '关注',
    following: '已关注',
    followers: '粉丝',
    videoDuration: '时长',
    imageToVideo: '图生视频 AI',
    aiCaptions: 'AI 字幕文案生成器',
    generateCaption: '生成 AI 文案',
    selectLanguage: '语言',
    publishVideo: '发布视频',
    promptPlaceholder: '描述您的视频创意或文案主题...',
    motionStyle: '动态风格',
    audioTrack: '背景音乐',
    durationLabel: '视频长度 (8–60秒)',
    trendingHashtags: '热门话题',
    trendingSounds: '热门原声',
    searchPlaceholder: '搜索创作者、音乐或话题...',
    editProfile: '编辑资料',
    myVideos: '作品',
    likedVideos: '喜欢',
    drafts: '草稿',
    notifications: '通知',
    copyLink: '复制链接',
    linkCopied: '链接已复制到剪贴板！',
    downloadVideo: '下载视频',
    seconds: '秒',
    generating: '正在生成 AI 视频...',
    generatedSuccess: 'AI 视频生成成功！',
    aiCaptionResult: 'AI 多语言字幕文案',
    hindi: 'हिंदी (Hindi)',
    english: 'English',
    chinese: '中文 (Chinese)',
    russian: 'Русский (Russian)',
    writeComment: '留下你的精彩评论...',
    post: '发布',
    noComments: '暂无评论，快来抢沙发吧！',
    views: '次播放',
    creatorStats: '创作者数据',
    bioDefault: '创作 AI 短视频与精彩时刻 🚀 | Zippy 创作者',
  },
  ru: {
    appName: 'Zippy',
    tagline: 'Короткие видео и магия ИИ',
    feed: 'Лента',
    discover: 'Интересное',
    create: 'Создать',
    aiStudio: 'ИИ Студия',
    inbox: 'Входящие',
    profile: 'Профиль',
    like: 'Нравится',
    likes: 'Лайков',
    comment: 'Коммент',
    comments: 'Комментарии',
    share: 'Поделиться',
    shares: 'Репостов',
    follow: 'Читать',
    following: 'Читаю',
    followers: 'Подписчики',
    videoDuration: 'Длительность',
    imageToVideo: 'ИИ Картинка в Видео',
    aiCaptions: 'ИИ Генератор подписей',
    generateCaption: 'Создать подпись ИИ',
    selectLanguage: 'Язык',
    publishVideo: 'Опубликовать',
    promptPlaceholder: 'Опишите концепцию видео или тему подписи...',
    motionStyle: 'Стиль движения',
    audioTrack: 'Фоновый трек',
    durationLabel: 'Длина видео (8–60 сек)',
    trendingHashtags: 'Популярные хэштеги',
    trendingSounds: 'Трендовая музыка',
    searchPlaceholder: 'Поиск авторов, треков или хэштегов...',
    editProfile: 'Изменить профиль',
    myVideos: 'Видео',
    likedVideos: 'Понравилось',
    drafts: 'Черновики',
    notifications: 'Уведомления',
    copyLink: 'Скопировать ссылку',
    linkCopied: 'Ссылка скопирована!',
    downloadVideo: 'Скачать видео',
    seconds: 'сек',
    generating: 'Генерация ИИ видео...',
    generatedSuccess: 'Видео успешно создано!',
    aiCaptionResult: 'Многоязычная ИИ подпись',
    hindi: 'हिंदी (Hindi)',
    english: 'English',
    chinese: '中文 (Chinese)',
    russian: 'Русский (Russian)',
    writeComment: 'Написать комментарий...',
    post: 'Отправить',
    noComments: 'Комментариев пока нет. Будьте первым!',
    views: 'просмотров',
    creatorStats: 'Аналитика автора',
    bioDefault: 'Создаю ИИ короткие видео и яркие моменты 🚀 | Автор Zippy',
  },
};

export const languageNames: Record<LanguageCode, string> = {
  en: 'English',
  hi: 'हिंदी (Hindi)',
  zh: '中文 (Chinese)',
  ru: 'Русский (Russian)',
};

export function formatCompactNumber(num: number): string {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
  if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
  return num.toString();
}
