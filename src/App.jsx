import React, { useState, useEffect, createContext, useContext } from 'react';
import { ChevronRight, ChevronLeft, Play, Pause, SkipForward, SkipBack, Menu, X, Settings, Volume2 } from 'lucide-react';

// ============================================
// TRANSLATIONS
// ============================================
const translations = {
  en: {
    appTitle: "Carnegie Mellon University",
    subtitle: "Guided Tour",
    chooseLanguage: "Choose Language",
    startTour: "Start Tour",
    onboarding1Title: "Welcome to the CMU Campus Tour",
    onboarding1Text: "Each stop on this campus tour includes an official audio introduction",
    onboarding2Title: "Control Your Experience", 
    onboarding2Text: "Audio can be paused or skipped at any time",
    onboarding3Title: "Explore at Your Pace",
    onboarding3Text: "Use the navigation menu to jump to any stop on the tour",
    next: "Next",
    skip: "Skip",
    getStarted: "Get Started",
    navOverview: "Tour Overview",
    settings: "Settings",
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
    pause: "Pause",
    play: "Play",
    nextStop: "Next Stop",
    previousStop: "Previous Stop",
    studentStories: "Hear from Our Students",
    stopContent: {
      1: { intro: "Hello! Welcome to the Carnegie Mellon University campus tour. This journey begins at our Coulter Welcome Center. First, some basic information about CMU - we are a global research university with over 15,000 students from around the world..." },
      2: { intro: "Welcome to the Tepper School of Business. Named after David Tepper, this building houses one of the top business schools in the nation..." },
      3: { intro: "You're now at the Gates and Hillman Centers, home to CMU's world-renowned School of Computer Science..." },
      4: { intro: "Sorrells Library serves as a quiet study space and engineering resource center..." },
      5: { intro: "Hamerschlag Hall is one of the original buildings on campus and houses the College of Engineering..." },
      6: { intro: "Baker Hall is home to the Dietrich College of Humanities and Social Sciences..." },
      7: { intro: "The College of Fine Arts building showcases CMU's commitment to the arts..." },
      8: { intro: "The Fence is one of CMU's most beloved traditions. Students paint it overnight to advertise events..." },
      9: { intro: "Scotty, our Scottish Terrier mascot, stands proudly near the center of campus..." },
      10: { intro: "Stever House is one of CMU's newest residence halls, offering modern amenities..." }
    }
  },
  zh: {
    appTitle: "卡内基梅隆大学",
    subtitle: "校园游览",
    chooseLanguage: "选择语言",
    startTour: "开始游览",
    onboarding1Title: "欢迎来到CMU校园游览",
    onboarding1Text: "此校园游览的每一站都带有一段官方介绍",
    onboarding2Title: "掌控您的体验",
    onboarding2Text: "录音可随时暂停或者跳过播放",
    onboarding3Title: "自由探索",
    onboarding3Text: "使用导航菜单可跳转至任意一站",
    next: "下一步",
    skip: "跳过",
    getStarted: "开始",
    navOverview: "导航一览",
    settings: "设置",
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
    pause: "暂停",
    play: "播放",
    nextStop: "下一站",
    previousStop: "上一站",
    studentStories: "倾听本校学生的故事",
    stopContent: {
      1: { intro: "大家好！欢迎来到卡内基梅隆大学的校园游览，这趟旅程会从我们的Coulter欢迎中心开始。首先来些关于CMU的基本信息，我们是一所全球性研究型大学，拥有超过15000名来自世界各地的学生..." },
      2: { intro: "欢迎来到Tepper商学院。这座以David Tepper命名的建筑，是全美顶尖商学院之一的所在地..." },
      3: { intro: "您现在位于Gates和Hillman中心，这里是CMU享誉世界的计算机科学学院..." },
      4: { intro: "Sorrells图书馆是一个安静的学习空间和工程资源中心..." },
      5: { intro: "Hamerschlag Hall是校园内最早的建筑之一，是工程学院的所在地..." },
      6: { intro: "Baker Hall是Dietrich人文与社会科学学院的所在地..." },
      7: { intro: "艺术学院大楼展示了CMU对艺术的承诺..." },
      8: { intro: "栅栏是CMU最受喜爱的传统之一。学生们通宵绘制它来宣传活动..." },
      9: { intro: "我们的苏格兰梗犬吉祥物Scotty骄傲地站在校园中心附近..." },
      10: { intro: "Stever House是CMU最新的宿舍楼之一，提供现代化设施..." }
    }
  }
};

const languages = [
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'zh', name: 'Chinese', nativeName: '简体中文' }
];

// ============================================
// TOUR DATA
// ============================================
const tourStops = [
  { id: 1, image: "https://images.unsplash.com/photo-1562774053-701939374585?w=800&auto=format&fit=crop&q=80", audioLength: "2:45" },
  { id: 2, image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&auto=format&fit=crop&q=80", audioLength: "3:10" },
  { id: 3, image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&auto=format&fit=crop&q=80", audioLength: "3:30" },
  { id: 4, image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=800&auto=format&fit=crop&q=80", audioLength: "2:20" },
  { id: 5, image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&auto=format&fit=crop&q=80", audioLength: "3:15" },
  { id: 6, image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&auto=format&fit=crop&q=80", audioLength: "2:55" },
  { id: 7, image: "https://images.unsplash.com/photo-1514905552197-0610a4d8fd73?w=800&auto=format&fit=crop&q=80", audioLength: "3:00" },
  { id: 8, image: "https://images.unsplash.com/photo-1524813686514-a57563d77965?w=800&auto=format&fit=crop&q=80", audioLength: "2:00" },
  { id: 9, image: "https://images.unsplash.com/photo-1584824486509-112e4181ff6b?w=800&auto=format&fit=crop&q=80", audioLength: "1:45" },
  { id: 10, image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800&auto=format&fit=crop&q=80", audioLength: "2:30" }
];

const studentStories = {
  1: [
    { id: 1, name: { en: "Ash", zh: "亚什" }, title: { en: "Favorite Sandwich", zh: "最爱的三明治" }, image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80" },
    { id: 2, name: { en: "Julia", zh: "朱莉娅" }, title: { en: "Campus Life", zh: "校园生活" }, image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&auto=format&fit=crop&q=80" }
  ],
  2: [{ id: 3, name: { en: "Michael", zh: "迈克尔" }, title: { en: "Business Projects", zh: "商业项目" }, image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&auto=format&fit=crop&q=80" }],
  3: [{ id: 4, name: { en: "Sarah", zh: "萨拉" }, title: { en: "Coding Journey", zh: "编程之旅" }, image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&auto=format&fit=crop&q=80" }]
};

// ============================================
// CONTEXT
// ============================================
const AppContext = createContext();

const useApp = () => useContext(AppContext);

// ============================================
// CMU ARCH SVG COMPONENT
// ============================================
const CMUArch = ({ className = "" }) => (
  <svg viewBox="0 0 400 300" className={className} fill="none" stroke="currentColor" strokeWidth="1.5">
    {/* Base structure */}
    <rect x="50" y="250" width="300" height="20" strokeWidth="2"/>
    {/* Left colonnade */}
    <rect x="50" y="180" width="80" height="70"/>
    <line x1="70" y1="180" x2="70" y2="250"/>
    <line x1="90" y1="180" x2="90" y2="250"/>
    <line x1="110" y1="180" x2="110" y2="250"/>
    {/* Right colonnade */}
    <rect x="270" y="180" width="80" height="70"/>
    <line x1="290" y1="180" x2="290" y2="250"/>
    <line x1="310" y1="180" x2="310" y2="250"/>
    <line x1="330" y1="180" x2="330" y2="250"/>
    {/* Main arch */}
    <rect x="130" y="120" width="140" height="130"/>
    <path d="M 140 250 L 140 180 Q 200 130 260 180 L 260 250" strokeWidth="2"/>
    {/* Columns on arch */}
    <line x1="145" y1="180" x2="145" y2="250"/>
    <line x1="255" y1="180" x2="255" y2="250"/>
    {/* Top structure */}
    <rect x="120" y="100" width="160" height="20"/>
    {/* Tower */}
    <rect x="165" y="30" width="70" height="70"/>
    <line x1="180" y1="30" x2="180" y2="100"/>
    <line x1="195" y1="30" x2="195" y2="100"/>
    <line x1="210" y1="30" x2="210" y2="100"/>
    <line x1="225" y1="30" x2="225" y2="100"/>
    {/* Tower top */}
    <rect x="160" y="20" width="80" height="10"/>
    <rect x="175" y="5" width="50" height="15"/>
  </svg>
);

// ============================================
// LANGUAGE SELECT PAGE
// ============================================
const LanguageSelectPage = ({ onSelect }) => {
  const [selectedLang, setSelectedLang] = useState(null);
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md flex flex-col items-center">
        <CMUArch className="w-64 h-48 text-gray-400 mb-8" />
        
        <h1 className="font-serif text-3xl text-red-800 italic mb-2 text-center">
          Carnegie Mellon University
        </h1>
        <p className="text-xl text-gray-600 mb-12">Guided Tour</p>
        
        <div className="w-full relative">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="w-full px-4 py-3 border-2 border-red-800 rounded-lg flex justify-between items-center text-gray-700 hover:bg-red-50 transition-colors"
          >
            <span>{selectedLang ? languages.find(l => l.code === selectedLang)?.nativeName : "Choose Language"}</span>
            <ChevronRight className={`w-5 h-5 text-red-800 transform transition-transform ${isOpen ? 'rotate-90' : ''}`} />
          </button>
          
          {isOpen && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white border-2 border-gray-200 rounded-lg shadow-lg overflow-hidden z-10">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => {
                    setSelectedLang(lang.code);
                    setIsOpen(false);
                  }}
                  className={`w-full px-4 py-3 text-left hover:bg-red-50 transition-colors ${
                    selectedLang === lang.code ? 'bg-red-100 text-red-800' : 'text-gray-700'
                  }`}
                >
                  {lang.nativeName}
                </button>
              ))}
            </div>
          )}
        </div>
        
        {selectedLang && (
          <button
            onClick={() => onSelect(selectedLang)}
            className="mt-8 w-full bg-red-800 text-white py-4 rounded-lg font-medium hover:bg-red-900 transition-colors"
          >
            {translations[selectedLang].startTour}
          </button>
        )}
      </div>
    </div>
  );
};

// ============================================
// ONBOARDING PAGE
// ============================================
const OnboardingPage = ({ lang, onComplete }) => {
  const [step, setStep] = useState(0);
  const t = translations[lang];
  
  const steps = [
    {
      title: t.onboarding1Title,
      text: t.onboarding1Text,
      icon: (
        <svg viewBox="0 0 100 100" className="w-32 h-32 text-gray-400" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M 20 70 L 20 50 L 35 35 L 50 50 L 50 70" />
          <polygon points="50,30 80,60 80,70 50,70" />
          <line x1="65" y1="50" x2="85" y2="35" />
          <line x1="85" y1="35" x2="90" y2="30" />
          <line x1="85" y1="35" x2="90" y2="40" />
          <line x1="85" y1="35" x2="80" y2="30" />
        </svg>
      )
    },
    {
      title: t.onboarding2Title,
      text: t.onboarding2Text,
      icon: (
        <svg viewBox="0 0 100 100" className="w-32 h-32 text-gray-400" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="30" y="20" width="25" height="45" rx="3" />
          <circle cx="42.5" cy="58" r="3" />
          <path d="M 60 40 Q 70 35 75 45 Q 80 55 70 60 Q 75 65 70 75" />
          <circle cx="68" cy="40" r="2" fill="currentColor" />
        </svg>
      )
    },
    {
      title: t.onboarding3Title,
      text: t.onboarding3Text,
      icon: (
        <svg viewBox="0 0 100 100" className="w-32 h-32 text-gray-400" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="20" y="25" width="60" height="50" rx="5" />
          <line x1="30" y1="40" x2="70" y2="40" />
          <line x1="30" y1="50" x2="70" y2="50" />
          <line x1="30" y1="60" x2="50" y2="60" />
          <circle cx="65" cy="60" r="5" />
          <path d="M 68 63 L 73 68" strokeWidth="2" />
        </svg>
      )
    }
  ];

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      onComplete();
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md flex flex-col items-center">
        <CMUArch className="w-48 h-36 text-gray-300 mb-8" />
        
        <p className="text-center text-gray-600 mb-8 px-4">
          {steps[step].text}
        </p>
        
        <div className="mb-12">
          {steps[step].icon}
        </div>
        
        <div className="flex gap-2 mb-8">
          {steps.map((_, i) => (
            <div
              key={i}
              className={`w-2 h-2 rounded-full transition-colors ${
                i === step ? 'bg-red-800' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
        
        <div className="w-full flex gap-4">
          <button
            onClick={onComplete}
            className="flex-1 py-3 text-gray-500 hover:text-gray-700 transition-colors"
          >
            {t.skip}
          </button>
          <button
            onClick={handleNext}
            className="flex-1 bg-red-800 text-white py-3 rounded-lg font-medium hover:bg-red-900 transition-colors"
          >
            {step === steps.length - 1 ? t.getStarted : t.next}
          </button>
        </div>
      </div>
    </div>
  );
};

// ============================================
// NAVIGATION MENU
// ============================================
const NavigationMenu = ({ isOpen, onClose, lang, currentStop, onSelectStop }) => {
  const t = translations[lang];
  
  return (
    <div className={`fixed inset-0 z-50 transition-transform duration-300 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative w-80 max-w-[85vw] h-full bg-white shadow-2xl overflow-y-auto">
        <div className="sticky top-0 bg-gray-800 text-white p-4 flex items-center gap-3">
          <Menu className="w-5 h-5" />
          <span className="font-medium">{t.navOverview}</span>
        </div>
        
        <div className="p-2">
          {tourStops.map((stop) => (
            <button
              key={stop.id}
              onClick={() => {
                onSelectStop(stop.id);
                onClose();
              }}
              className={`w-full flex items-center gap-3 p-3 rounded-lg text-left transition-colors ${
                currentStop === stop.id ? 'bg-red-100 text-red-800' : 'hover:bg-gray-100'
              }`}
            >
              <span className="w-8 h-8 rounded-full border-2 border-current flex items-center justify-center text-sm font-medium">
                {stop.id}
              </span>
              <span className="flex-1">{t.stops[stop.id].name}</span>
            </button>
          ))}
        </div>
        
        <div className="border-t p-4">
          <button className="flex items-center gap-3 text-gray-600 hover:text-gray-900 transition-colors">
            <Settings className="w-5 h-5" />
            <span>{t.settings}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

// ============================================
// AUDIO PLAYER
// ============================================
const AudioPlayer = ({ stopId, lang, isPlaying, onTogglePlay, progress }) => {
  const t = translations[lang];
  const stop = tourStops.find(s => s.id === stopId);
  
  return (
    <div className="bg-white rounded-xl shadow-lg p-4">
      <div className="flex items-center gap-3 mb-3">
        <span className="w-8 h-8 bg-red-800 text-white rounded-full flex items-center justify-center text-sm font-bold">
          {stopId}
        </span>
        <span className="font-medium text-red-800">{t.stops[stopId].name}</span>
      </div>
      
      <div className="mb-4">
        <div className="h-1 bg-gray-200 rounded-full overflow-hidden">
          <div 
            className="h-full bg-red-800 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
      
      <div className="flex items-center justify-center gap-6">
        <button className="p-2 text-gray-500 hover:text-red-800 transition-colors">
          <SkipBack className="w-6 h-6" />
        </button>
        <button 
          onClick={onTogglePlay}
          className="w-14 h-14 bg-white border-2 border-gray-300 rounded-full flex items-center justify-center hover:border-red-800 transition-colors"
        >
          {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-1" />}
        </button>
        <button className="p-2 text-gray-500 hover:text-red-800 transition-colors">
          <SkipForward className="w-6 h-6" />
        </button>
        <button className="p-2 text-gray-500 hover:text-red-800 transition-colors">
          <SkipForward className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};

// ============================================
// TOUR STOP PAGE
// ============================================
const TourStopPage = ({ stopId, lang, onOpenMenu, onNavigate }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(15);
  const t = translations[lang];
  const stop = tourStops.find(s => s.id === stopId);
  const stories = studentStories[stopId] || [];
  
  useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress(p => p >= 100 ? 0 : p + 1);
      }, 500);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header Image */}
      <div className="relative h-64">
        <img 
          src={stop.image} 
          alt={t.stops[stopId].name}
          className="w-full h-full object-cover"
        />
        <button 
          onClick={onOpenMenu}
          className="absolute top-4 left-4 w-10 h-10 bg-white/90 rounded-lg flex items-center justify-center shadow-lg"
        >
          <Menu className="w-5 h-5" />
        </button>
      </div>
      
      {/* Audio Player */}
      <div className="px-4 -mt-8 relative z-10">
        <AudioPlayer 
          stopId={stopId}
          lang={lang}
          isPlaying={isPlaying}
          onTogglePlay={() => setIsPlaying(!isPlaying)}
          progress={progress}
        />
      </div>
      
      {/* Transcript */}
      <div className="p-4">
        <div className="bg-blue-900 text-white p-4 rounded-xl">
          <p className="text-sm leading-relaxed">
            {t.stopContent[stopId]?.intro || "Audio transcript will appear here..."}
          </p>
        </div>
      </div>
      
      {/* Student Stories */}
      {stories.length > 0 && (
        <div className="p-4">
          <h3 className="text-gray-600 mb-4">{t.studentStories}</h3>
          <div className="flex gap-4 overflow-x-auto pb-4">
            {stories.map((story) => (
              <div key={story.id} className="flex-shrink-0 w-40">
                <div className="relative">
                  <img 
                    src={story.image}
                    alt={story.name[lang]}
                    className="w-40 h-32 object-cover rounded-lg"
                  />
                  <div className="absolute bottom-2 left-2 w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center">
                    <span className="text-xl">🎧</span>
                  </div>
                </div>
                <p className="mt-2 text-sm font-medium">{story.name[lang]} {story.title[lang]}</p>
              </div>
            ))}
          </div>
        </div>
      )}
      
      {/* Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t p-4 flex gap-4">
        {stopId > 1 && (
          <button 
            onClick={() => onNavigate(stopId - 1)}
            className="flex-1 flex items-center justify-center gap-2 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
            <span>{t.previousStop}</span>
          </button>
        )}
        {stopId < 10 && (
          <button 
            onClick={() => onNavigate(stopId + 1)}
            className="flex-1 flex items-center justify-center gap-2 py-3 bg-red-800 text-white rounded-lg hover:bg-red-900 transition-colors"
          >
            <span>{t.nextStop}</span>
            <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </div>
      <div className="h-20" /> {/* Spacer for fixed nav */}
    </div>
  );
};

// ============================================
// MAIN APP
// ============================================
export default function CMUTourApp() {
  const [page, setPage] = useState('language'); // language, onboarding, tour
  const [language, setLanguage] = useState(null);
  const [currentStop, setCurrentStop] = useState(1);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLanguageSelect = (lang) => {
    setLanguage(lang);
    setPage('onboarding');
  };

  const handleOnboardingComplete = () => {
    setPage('tour');
  };

  const handleSelectStop = (stopId) => {
    setCurrentStop(stopId);
  };

  return (
    <div className="max-w-md mx-auto bg-white min-h-screen shadow-2xl">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Crimson+Pro:ital,wght@0,400;0,600;1,400&family=DM+Sans:wght@400;500;600&display=swap');
        
        .font-serif {
          font-family: 'Crimson Pro', Georgia, serif;
        }
        
        body {
          font-family: 'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif;
          background-color: #f0f0f0;
        }
      `}</style>
      
      {page === 'language' && (
        <LanguageSelectPage onSelect={handleLanguageSelect} />
      )}
      
      {page === 'onboarding' && language && (
        <OnboardingPage lang={language} onComplete={handleOnboardingComplete} />
      )}
      
      {page === 'tour' && language && (
        <>
          <TourStopPage 
            stopId={currentStop}
            lang={language}
            onOpenMenu={() => setMenuOpen(true)}
            onNavigate={handleSelectStop}
          />
          <NavigationMenu 
            isOpen={menuOpen}
            onClose={() => setMenuOpen(false)}
            lang={language}
            currentStop={currentStop}
            onSelectStop={handleSelectStop}
          />
        </>
      )}
    </div>
  );
}
