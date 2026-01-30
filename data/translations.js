/**
 * CMU Tour - Translations
 * All text content in supported languages
 */

const translations = {
  en: {
    // App info
    title: "Carnegie Mellon University",
    subtitle: "Guided Tour",
    
    // Language selection
    chooseLanguage: "Choose Language",
    startTour: "Start Tour",
    
    // Onboarding
    onboarding: [
      {
        title: "Welcome to the CMU Campus Tour",
        description: "Each stop on this campus tour includes an official audio introduction"
      },
      {
        title: "Control Your Experience",
        description: "Audio can be paused or skipped at any time"
      }
    ],
    
    // Navigation
    navigation: "Navigation",
    settings: "Settings",
    
    // Tour
    listenToStudents: "Listen to student stories",
    next: "Next",
    back: "Back",
    begin: "Begin Tour",
    
    // Student stories
    studentStories: [
      { name: "Ash", title: "Favorite Sandwich" },
      { name: "Julia", title: "Best Study Spot" },
      { name: "Marcus", title: "Campus Traditions" }
    ]
  },
  
  zh: {
    // App info
    title: "卡内基梅隆大学",
    subtitle: "校园导览",
    
    // Language selection
    chooseLanguage: "选择语言",
    startTour: "开始导览",
    
    // Onboarding
    onboarding: [
      {
        title: "欢迎来到CMU校园导览",
        description: "此校园游览的每一站都带有一段官方介绍"
      },
      {
        title: "掌控您的体验",
        description: "录音可随时暂停或者跳过播放"
      }
    ],
    
    // Navigation
    navigation: "导航一览",
    settings: "设置",
    
    // Tour
    listenToStudents: "倾听本校学生的故事",
    next: "下一步",
    back: "返回",
    begin: "开始导览",
    
    // Student stories
    studentStories: [
      { name: "亚什", title: "最爱的三明治" },
      { name: "朱莉娅", title: "最佳学习地点" },
      { name: "马库斯", title: "校园传统" }
    ]
  }
};

// Supported languages list
const supportedLanguages = [
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'zh', name: 'Chinese', nativeName: '简体中文' }
];

export { translations, supportedLanguages };
