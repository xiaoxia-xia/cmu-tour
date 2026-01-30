import React, { useState, useEffect, useRef } from 'react';

// Language content
const content = {
  en: {
    title: "Carnegie Mellon University",
    subtitle: "Guided Tour",
    chooseLanguage: "Choose Language",
    startTour: "Start Tour",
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
    navigation: "Navigation",
    settings: "Settings",
    listenToStudents: "Listen to student stories",
    stops: [
      { id: 1, name: "Coulter Welcome Center", description: "Hello! Welcome to Carnegie Mellon University's campus tour. This journey will begin at our Coulter Welcome Center. First, some basic information about CMU..." },
      { id: 2, name: "Tepper School of Business", description: "Welcome to the Tepper School of Business, one of the top business schools in the world. Named after alumnus David Tepper, this building houses cutting-edge research facilities..." },
      { id: 3, name: "Gates & Hillman Computer Science", description: "The Gates and Hillman Centers house the School of Computer Science, consistently ranked among the best in the world. Here, groundbreaking research in AI, robotics, and more takes place..." },
      { id: 4, name: "Sorrells Library", description: "Sorrells Library serves as a quiet study space and research hub for engineering students. The modern facility offers collaborative spaces and extensive technical resources..." },
      { id: 5, name: "Hamerschlag Engineering", description: "Hamerschlag Hall is home to the College of Engineering. This historic building has been the birthplace of countless innovations since 1912..." },
      { id: 6, name: "Baker Humanities & Social Sciences", description: "Baker Hall houses the Dietrich College of Humanities and Social Sciences, where students explore psychology, history, English, and more..." },
      { id: 7, name: "CFA College of Fine Arts", description: "The College of Fine Arts is one of the nation's oldest and most respected arts programs, featuring world-class programs in art, architecture, design, drama, and music..." },
      { id: 8, name: "The Fence", description: "The Fence is CMU's most cherished tradition. Student organizations paint it to advertise events, and it must be guarded overnight. It's repainted thousands of times..." },
      { id: 9, name: "Scotty Statue", description: "Meet Scotty, our beloved Scottish Terrier mascot! This bronze statue is a popular photo spot and represents the Tartan spirit..." },
      { id: 10, name: "Stever House", description: "Stever House is a freshman residence hall offering a tight-knit community experience. The building features suite-style living and various amenities..." }
    ],
    next: "Next",
    back: "Back",
    begin: "Begin Tour",
    studentStories: [
      { name: "Ash", title: "Favorite Sandwich" },
      { name: "Julia", title: "Best Study Spot" }
    ]
  },
  zh: {
    title: "卡内基梅隆大学",
    subtitle: "校园导览",
    chooseLanguage: "选择语言",
    startTour: "开始导览",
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
    navigation: "导航一览",
    settings: "设置",
    listenToStudents: "倾听本校学生的故事",
    stops: [
      { id: 1, name: "Coulter 欢迎中心", description: "大家好！欢迎来到卡内基梅隆大学的校园游览，这趟旅程会从我们的Coulter 欢迎中心开始。首先来些关于CMU的基本信息，我们是..." },
      { id: 2, name: "Tepper 商学院", description: "欢迎来到Tepper商学院，全球顶尖的商学院之一。这座以校友David Tepper命名的建筑拥有尖端的研究设施..." },
      { id: 3, name: "Gates & Hillman 计算机科学学院", description: "Gates和Hillman中心是计算机科学学院的所在地，该学院一直被评为世界最佳之一。在这里，AI、机器人等领域的开创性研究正在进行..." },
      { id: 4, name: "Sorrells 图书馆", description: "Sorrells图书馆是工程学生的安静学习空间和研究中心。这座现代化设施提供协作空间和丰富的技术资源..." },
      { id: 5, name: "Hamerschlag 工程学院", description: "Hamerschlag Hall是工程学院的所在地。这座历史建筑自1912年以来一直是无数创新的诞生地..." },
      { id: 6, name: "Baker 人文和社会科学学院", description: "Baker Hall是Dietrich人文和社会科学学院的所在地，学生在这里探索心理学、历史、英语等学科..." },
      { id: 7, name: "CFA 艺术学院", description: "艺术学院是美国历史最悠久、最受尊敬的艺术项目之一，拥有世界一流的艺术、建筑、设计、戏剧和音乐课程..." },
      { id: 8, name: "The Fence 栅栏", description: "栅栏是CMU最珍贵的传统。学生组织在上面绑画以宣传活动，而且必须通宵守护。它已被重新粉刷了数千次..." },
      { id: 9, name: "Scotty 雕像", description: "来认识Scotty，我们可爱的苏格兰梗犬吉祥物！这座青铜雕像是热门的拍照地点，代表着Tartan精神..." },
      { id: 10, name: "Stever 宿舍楼", description: "Stever House是一座新生宿舍楼，提供紧密的社区体验。这座建筑采用套房式居住，并配有各种设施..." }
    ],
    next: "下一步",
    back: "返回",
    begin: "开始导览",
    studentStories: [
      { name: "亚什", title: "最爱的三明治" },
      { name: "朱莉娅", title: "最佳学习地点" }
    ]
  }
};

// CMU Tower SVG Component
const CMUTower = ({ className = "" }) => (
  <svg viewBox="0 0 200 280" className={className} fill="none" stroke="currentColor" strokeWidth="1.5">
    {/* Tower base platform */}
    <rect x="20" y="250" width="160" height="8" />
    <rect x="10" y="258" width="180" height="8" />
    
    {/* Main colonnade - left wing */}
    <rect x="15" y="180" width="50" height="70" />
    <line x1="25" y1="180" x2="25" y2="250" />
    <line x1="35" y1="180" x2="35" y2="250" />
    <line x1="45" y1="180" x2="45" y2="250" />
    <line x1="55" y1="180" x2="55" y2="250" />
    {/* Arches left */}
    <path d="M 20 250 Q 20 220, 30 220 Q 40 220, 40 250" />
    <path d="M 45 250 Q 45 220, 55 220 Q 65 220, 65 250" />
    
    {/* Main colonnade - right wing */}
    <rect x="135" y="180" width="50" height="70" />
    <line x1="145" y1="180" x2="145" y2="250" />
    <line x1="155" y1="180" x2="155" y2="250" />
    <line x1="165" y1="180" x2="165" y2="250" />
    <line x1="175" y1="180" x2="175" y2="250" />
    {/* Arches right */}
    <path d="M 135 250 Q 135 220, 145 220 Q 155 220, 155 250" />
    <path d="M 160 250 Q 160 220, 170 220 Q 180 220, 180 250" />
    
    {/* Center arch structure */}
    <rect x="65" y="140" width="70" height="110" />
    <path d="M 70 250 Q 100 180, 130 250" strokeWidth="2" />
    
    {/* Columns on arch */}
    <line x1="75" y1="140" x2="75" y2="250" />
    <line x1="125" y1="140" x2="125" y2="250" />
    
    {/* Tower structure */}
    <rect x="75" y="60" width="50" height="80" />
    <line x1="85" y1="60" x2="85" y2="140" />
    <line x1="95" y1="60" x2="95" y2="140" />
    <line x1="105" y1="60" x2="105" y2="140" />
    <line x1="115" y1="60" x2="115" y2="140" />
    
    {/* Tower top sections */}
    <rect x="80" y="35" width="40" height="25" />
    <rect x="85" y="15" width="30" height="20" />
    <rect x="90" y="5" width="20" height="10" />
    
    {/* Decorative top */}
    <line x1="100" y1="0" x2="100" y2="5" />
  </svg>
);

// Megaphone Icon
const MegaphoneIcon = () => (
  <svg viewBox="0 0 100 80" className="w-32 h-24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M 20 50 L 20 30 Q 20 25, 25 25 L 35 25 L 35 55 L 25 55 Q 20 55, 20 50" />
    <path d="M 35 25 L 70 15 Q 75 13, 75 20 L 75 60 Q 75 67, 70 65 L 35 55" />
    <circle cx="80" cy="20" r="3" />
    <circle cx="85" cy="30" r="2" />
    <circle cx="88" cy="40" r="3" />
    <path d="M 25 55 L 20 70 Q 18 75, 23 75 L 32 75 Q 37 75, 35 70 L 30 55" />
  </svg>
);

// Phone Touch Icon
const PhoneTouchIcon = () => (
  <svg viewBox="0 0 100 100" className="w-32 h-32" fill="none" stroke="currentColor" strokeWidth="1.5">
    {/* Phone */}
    <rect x="20" y="15" width="35" height="60" rx="4" />
    <circle cx="37" cy="65" r="3" />
    <rect x="25" y="22" width="25" height="35" strokeWidth="1" />
    
    {/* Hand */}
    <path d="M 60 50 Q 65 45, 70 50 L 80 60 Q 85 65, 80 70 L 65 80 Q 55 85, 50 75 L 45 60 Q 42 50, 50 50 Z" strokeWidth="2" />
    <path d="M 55 55 L 45 45" />
  </svg>
);

// Audio Player Component
const AudioPlayer = ({ isPlaying, onPlayPause, progress = 0.15 }) => (
  <div className="flex flex-col gap-3">
    <div className="relative h-1.5 bg-gray-200 rounded-full overflow-hidden">
      <div 
        className="absolute left-0 top-0 h-full bg-cmu-red rounded-full transition-all duration-300"
        style={{ width: `${progress * 100}%` }}
      />
      <div 
        className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-cmu-red rounded-full shadow-md transition-all duration-300"
        style={{ left: `calc(${progress * 100}% - 6px)` }}
      />
    </div>
    <div className="flex items-center justify-center gap-6">
      <button className="p-2 text-cmu-red hover:bg-red-50 rounded-full transition-colors">
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 5v14M5 12l7-7M5 12l7 7" />
          <text x="15" y="10" fontSize="6" fill="currentColor" stroke="none">10</text>
        </svg>
      </button>
      <button 
        onClick={onPlayPause}
        className="w-14 h-14 flex items-center justify-center border-2 border-cmu-red rounded-full text-cmu-red hover:bg-red-50 transition-colors"
      >
        {isPlaying ? (
          <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor">
            <rect x="6" y="4" width="4" height="16" rx="1" />
            <rect x="14" y="4" width="4" height="16" rx="1" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor">
            <path d="M8 5v14l11-7z" />
          </svg>
        )}
      </button>
      <button className="p-2 text-cmu-red hover:bg-red-50 rounded-full transition-colors">
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor">
          <path d="M5 4l10 8-10 8V4z" />
          <rect x="17" y="4" width="2" height="16" rx="1" />
        </svg>
      </button>
      <button className="p-2 text-cmu-red hover:bg-red-50 rounded-full transition-colors">
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 5v14M19 12l-7 7M19 12l-7-7" />
          <text x="2" y="10" fontSize="6" fill="currentColor" stroke="none">10</text>
        </svg>
      </button>
    </div>
  </div>
);

// Main App Component
export default function CMUTourApp() {
  const [currentScreen, setCurrentScreen] = useState('language'); // language, onboarding, tour
  const [language, setLanguage] = useState('en');
  const [onboardingStep, setOnboardingStep] = useState(0);
  const [currentStop, setCurrentStop] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioProgress, setAudioProgress] = useState(0.15);

  const t = content[language];

  // Simulate audio progress
  useEffect(() => {
    let interval;
    if (isPlaying && currentScreen === 'tour') {
      interval = setInterval(() => {
        setAudioProgress(prev => {
          if (prev >= 1) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 0.01;
        });
      }, 300);
    }
    return () => clearInterval(interval);
  }, [isPlaying, currentScreen]);

  const handleLanguageSelect = (lang) => {
    setLanguage(lang);
  };

  const handleStartTour = () => {
    setCurrentScreen('onboarding');
  };

  const handleOnboardingNext = () => {
    if (onboardingStep < t.onboarding.length - 1) {
      setOnboardingStep(prev => prev + 1);
    } else {
      setCurrentScreen('tour');
    }
  };

  const handleStopSelect = (index) => {
    setCurrentStop(index);
    setMenuOpen(false);
    setAudioProgress(0);
    setIsPlaying(false);
  };

  // Language Selection Screen
  if (currentScreen === 'language') {
    return (
      <div className="min-h-screen bg-white flex flex-col">
        <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
          <CMUTower className="w-48 h-64 text-cmu-red mb-8" />
          
          <h1 className="font-serif text-3xl text-cmu-red italic text-center mb-1">
            {content.en.title}
          </h1>
          <p className="text-xl text-gray-700 mb-8">{content.en.subtitle}</p>
          
          <div className="w-full max-w-sm">
            <div className="border border-cmu-red rounded-lg overflow-hidden">
              <div className="px-4 py-3 flex items-center justify-between border-b border-cmu-red bg-white">
                <span className="text-gray-700">{content.en.chooseLanguage}</span>
                <svg viewBox="0 0 24 24" className="w-5 h-5 text-cmu-red" fill="currentColor">
                  <path d="M7 10l5 5 5-5z" />
                </svg>
              </div>
              <div className="divide-y divide-gray-100">
                {[
                  { code: 'en', name: 'English' },
                  { code: 'zh', name: '简体中文' },
                ].map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => handleLanguageSelect(lang.code)}
                    className={`w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors ${
                      language === lang.code ? 'bg-red-50 text-cmu-red font-medium' : 'text-gray-700'
                    }`}
                  >
                    {lang.name}
                  </button>
                ))}
              </div>
            </div>
            
            <button
              onClick={handleStartTour}
              className="w-full mt-6 py-3 bg-cmu-red text-white rounded-lg font-medium hover:bg-red-800 transition-colors"
            >
              {t.startTour}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Onboarding Screen
  if (currentScreen === 'onboarding') {
    const currentOnboarding = t.onboarding[onboardingStep];
    
    return (
      <div className="min-h-screen bg-white flex flex-col">
        <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
          <CMUTower className="w-40 h-56 text-gray-300 mb-8" />
          
          <p className="text-lg text-gray-700 text-center mb-8 max-w-xs">
            {currentOnboarding.description}
          </p>
          
          <div className="text-gray-400 mb-12">
            {onboardingStep === 0 ? <MegaphoneIcon /> : <PhoneTouchIcon />}
          </div>
          
          {/* Progress dots */}
          <div className="flex gap-2 mb-8">
            {t.onboarding.map((_, index) => (
              <div
                key={index}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === onboardingStep ? 'bg-cmu-red' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
          
          <button
            onClick={handleOnboardingNext}
            className="px-12 py-3 bg-cmu-red text-white rounded-lg font-medium hover:bg-red-800 transition-colors"
          >
            {onboardingStep < t.onboarding.length - 1 ? t.next : t.begin}
          </button>
        </div>
      </div>
    );
  }

  // Tour Screen
  const currentTourStop = t.stops[currentStop];

  return (
    <div className="min-h-screen bg-white flex flex-col relative">
      {/* Menu Overlay */}
      <div 
        className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 ${
          menuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setMenuOpen(false)}
      />
      
      {/* Side Menu */}
      <div 
        className={`fixed left-0 top-0 h-full w-80 max-w-[85vw] bg-white z-50 transform transition-transform duration-300 ease-out ${
          menuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center gap-3 px-4 py-4 bg-gray-800 text-white">
          <button onClick={() => setMenuOpen(false)} className="p-1">
            <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <span className="font-medium">{t.navigation}</span>
        </div>
        
        <div className="py-2 overflow-y-auto h-[calc(100%-120px)]">
          {t.stops.map((stop, index) => (
            <button
              key={stop.id}
              onClick={() => handleStopSelect(index)}
              className={`w-full px-4 py-4 flex items-center gap-4 hover:bg-gray-50 transition-colors ${
                currentStop === index ? 'bg-red-50' : ''
              }`}
            >
              <span className={`w-8 h-8 flex items-center justify-center rounded-full border-2 text-sm font-medium ${
                currentStop === index 
                  ? 'border-cmu-red text-cmu-red bg-red-50' 
                  : 'border-gray-300 text-gray-500'
              }`}>
                {stop.id}
              </span>
              <span className={`text-left ${currentStop === index ? 'text-cmu-red font-medium' : 'text-gray-700'}`}>
                {stop.name}
              </span>
            </button>
          ))}
        </div>
        
        <div className="absolute bottom-0 left-0 right-0 border-t border-gray-200 px-4 py-4">
          <button className="flex items-center gap-3 text-gray-600 hover:text-gray-800">
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="3" />
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
            </svg>
            <span>{t.settings}</span>
          </button>
        </div>
      </div>

      {/* Header */}
      <div className="relative">
        {/* Tour Stop Image */}
        <div className="h-64 bg-gradient-to-br from-gray-100 to-gray-200 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white/20" />
          
          {/* Placeholder image pattern based on stop */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-gray-400">
              <svg viewBox="0 0 24 24" className="w-16 h-16 mx-auto mb-2" fill="none" stroke="currentColor" strokeWidth="1">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <path d="M21 15l-5-5L5 21" />
              </svg>
              <p className="text-sm">{currentTourStop.name}</p>
            </div>
          </div>
          
          {/* Menu Button */}
          <button 
            onClick={() => setMenuOpen(true)}
            className="absolute top-4 left-4 w-10 h-10 bg-white/90 backdrop-blur rounded-lg flex items-center justify-center shadow-lg hover:bg-white transition-colors"
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 px-4 py-6 -mt-4 bg-white rounded-t-3xl relative z-10">
        {/* Stop Title */}
        <div className="flex items-center gap-3 mb-4">
          <span className="w-8 h-8 flex items-center justify-center bg-cmu-red text-white rounded-full text-sm font-bold">
            {currentTourStop.id}
          </span>
          <h2 className="text-xl font-semibold text-cmu-red">{currentTourStop.name}</h2>
        </div>

        {/* Audio Player */}
        <div className="mb-6">
          <AudioPlayer 
            isPlaying={isPlaying} 
            onPlayPause={() => setIsPlaying(!isPlaying)}
            progress={audioProgress}
          />
        </div>

        {/* Transcript */}
        <div className="bg-gray-800 text-white rounded-xl p-4 mb-6">
          <p className="text-sm leading-relaxed line-clamp-4">
            {currentTourStop.description}
          </p>
          <button className="mt-2 text-gray-400 hover:text-white text-xs flex items-center gap-1">
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>
        </div>

        {/* Student Stories */}
        <div>
          <h3 className="text-sm text-gray-600 mb-3">{t.listenToStudents}</h3>
          <div className="flex gap-3 overflow-x-auto pb-2">
            {t.studentStories.map((story, index) => (
              <div 
                key={index}
                className="flex-shrink-0 w-36 bg-gray-100 rounded-xl overflow-hidden"
              >
                <div className="h-24 bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                    <svg viewBox="0 0 24 24" className="w-6 h-6 text-yellow-500" fill="currentColor">
                      <circle cx="12" cy="8" r="5" />
                      <path d="M20 21a8 8 0 0 0-16 0" />
                    </svg>
                  </div>
                </div>
                <div className="p-2 text-center">
                  <p className="text-xs text-gray-500">{story.name}</p>
                  <p className="text-xs font-medium text-gray-700 truncate">{story.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Navigation Dots */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 flex gap-1.5 bg-white/90 backdrop-blur px-3 py-2 rounded-full shadow-lg">
        {t.stops.map((_, index) => (
          <button
            key={index}
            onClick={() => handleStopSelect(index)}
            className={`w-2 h-2 rounded-full transition-all ${
              currentStop === index 
                ? 'bg-cmu-red w-6' 
                : 'bg-gray-300 hover:bg-gray-400'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
