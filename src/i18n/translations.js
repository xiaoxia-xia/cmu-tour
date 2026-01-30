export const translations = {
  en: {
    appTitle: "Carnegie Mellon University",
    subtitle: "Guided Tour",
    chooseLanguage: "Choose Language",
    startTour: "Start Tour",
    
    // Onboarding
    onboarding1Title: "Welcome to the CMU Campus Tour",
    onboarding1Text: "Each stop on this campus tour includes an official audio introduction",
    onboarding2Title: "Control Your Experience",
    onboarding2Text: "Audio can be paused or skipped at any time",
    onboarding3Title: "Explore at Your Pace",
    onboarding3Text: "Use the navigation menu to jump to any stop on the tour",
    next: "Next",
    skip: "Skip",
    getStarted: "Get Started",
    
    // Navigation
    navOverview: "Tour Overview",
    settings: "Settings",
    
    // Tour stops
    stops: {
      1: { name: "Coulter Welcome Center", shortName: "Welcome Center" },
      2: { name: "Tepper School of Business", shortName: "Tepper School" },
      3: { name: "Gates & Hillman Center", shortName: "Computer Science" },
      4: { name: "Sorrells Library", shortName: "Library" },
      5: { name: "Hamerschlag Hall", shortName: "Engineering" },
      6: { name: "Baker Hall", shortName: "Humanities & Social Sciences" },
      7: { name: "College of Fine Arts", shortName: "CFA" },
      8: { name: "The Fence", shortName: "The Fence" },
      9: { name: "Scotty Statue", shortName: "Scotty" },
      10: { name: "Stever House", shortName: "Residence Hall" }
    },
    
    // Audio player
    pause: "Pause",
    play: "Play",
    nextStop: "Next Stop",
    previousStop: "Previous Stop",
    
    // Student stories
    studentStories: "Hear from Our Students",
    
    // Sample content for stops
    stopContent: {
      1: {
        intro: "Hello! Welcome to the Carnegie Mellon University campus tour. This journey begins at our Coulter Welcome Center. First, some basic information about CMU - we are a global research university with over 15,000 students...",
        studentStories: [
          { name: "Ash", title: "Favorite Sandwich" },
          { name: "Julia", title: "Campus Life" }
        ]
      }
    }
  },
  
  zh: {
    appTitle: "卡内基梅隆大学",
    subtitle: "校园游览",
    chooseLanguage: "选择语言",
    startTour: "开始游览",
    
    // Onboarding
    onboarding1Title: "欢迎来到CMU校园游览",
    onboarding1Text: "此校园游览的每一站都带有一段官方介绍",
    onboarding2Title: "掌控您的体验",
    onboarding2Text: "录音可随时暂停或者跳过播放",
    onboarding3Title: "自由探索",
    onboarding3Text: "使用导航菜单可跳转至任意一站",
    next: "下一步",
    skip: "跳过",
    getStarted: "开始",
    
    // Navigation
    navOverview: "导航一览",
    settings: "设置",
    
    // Tour stops
    stops: {
      1: { name: "Coulter 欢迎中心", shortName: "欢迎中心" },
      2: { name: "Tepper 商学院", shortName: "商学院" },
      3: { name: "Gates & Hillman 计算机科学学院", shortName: "计算机学院" },
      4: { name: "Sorrells 图书馆", shortName: "图书馆" },
      5: { name: "Hamerschlag 工程学院", shortName: "工程学院" },
      6: { name: "Baker 人文和社会科学学院", shortName: "人文学院" },
      7: { name: "CFA 艺术学院", shortName: "艺术学院" },
      8: { name: "The Fence 栅栏", shortName: "栅栏" },
      9: { name: "Scotty 雕像", shortName: "雕像" },
      10: { name: "Stever 宿舍楼", shortName: "宿舍楼" }
    },
    
    // Audio player
    pause: "暂停",
    play: "播放",
    nextStop: "下一站",
    previousStop: "上一站",
    
    // Student stories
    studentStories: "倾听本校学生的故事",
    
    // Sample content for stops
    stopContent: {
      1: {
        intro: "大家好！欢迎来到卡内基梅隆大学的校园游览，这趟旅程会从我们的Coulter欢迎中心开始。首先来些关于CMU的基本信息，我们是一所全球性研究型大学，拥有超过15000名学生...",
        studentStories: [
          { name: "亚什", title: "最爱的三明治" },
          { name: "朱莉娅", title: "校园生活" }
        ]
      }
    }
  }
};

export const languages = [
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'zh', name: 'Chinese', nativeName: '简体中文' }
];
