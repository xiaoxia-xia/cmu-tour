/**
 * CMU Tour - Tour Stops Data
 * Information about each location on the tour
 */

const tourStops = {
  en: [
    {
      id: 1,
      name: "Coulter Welcome Center",
      shortName: "Welcome Center",
      description: "Hello! Welcome to Carnegie Mellon University's campus tour. This journey will begin at our Coulter Welcome Center. First, some basic information about CMU — we're a global research university known for creativity, collaboration, and real-world problem solving. Founded in 1900 by Andrew Carnegie, we've grown into one of the most innovative institutions in the world.",
      audioDuration: "2:45"
    },
    {
      id: 2,
      name: "Tepper School of Business",
      shortName: "Tepper",
      description: "Welcome to the Tepper School of Business, one of the top business schools in the world. Named after alumnus David Tepper, this state-of-the-art building houses cutting-edge research facilities and collaborative learning spaces. Our approach combines analytical rigor with creative thinking.",
      audioDuration: "2:30"
    },
    {
      id: 3,
      name: "Gates & Hillman Computer Science",
      shortName: "Gates & Hillman",
      description: "The Gates and Hillman Centers house the School of Computer Science, consistently ranked among the best in the world. Here, groundbreaking research in artificial intelligence, robotics, machine learning, and human-computer interaction takes place every day.",
      audioDuration: "3:00"
    },
    {
      id: 4,
      name: "Sorrells Library",
      shortName: "Sorrells Library",
      description: "Sorrells Library serves as a quiet study space and research hub for engineering students. The modern facility offers collaborative spaces, individual study rooms, and extensive technical resources to support academic excellence.",
      audioDuration: "1:45"
    },
    {
      id: 5,
      name: "Hamerschlag Engineering",
      shortName: "Hamerschlag",
      description: "Hamerschlag Hall is home to the College of Engineering. This historic building has been the birthplace of countless innovations since 1912, from nuclear science to robotics. Today it continues that legacy of engineering excellence.",
      audioDuration: "2:15"
    },
    {
      id: 6,
      name: "Baker Humanities & Social Sciences",
      shortName: "Baker Hall",
      description: "Baker Hall houses the Dietrich College of Humanities and Social Sciences, where students explore psychology, history, English, philosophy, and more. The interdisciplinary approach here prepares students to think critically about complex global challenges.",
      audioDuration: "2:00"
    },
    {
      id: 7,
      name: "CFA College of Fine Arts",
      shortName: "CFA",
      description: "The College of Fine Arts is one of the nation's oldest and most respected arts programs, featuring world-class programs in art, architecture, design, drama, and music. Many Broadway stars and renowned artists began their journeys here.",
      audioDuration: "2:30"
    },
    {
      id: 8,
      name: "The Fence",
      shortName: "The Fence",
      description: "The Fence is CMU's most cherished tradition. Student organizations paint it to advertise events, and it must be guarded overnight to claim it. It's been repainted over 50 layers thick! This symbol represents the creative spirit of our campus community.",
      audioDuration: "1:30"
    },
    {
      id: 9,
      name: "Scotty Statue",
      shortName: "Scotty",
      description: "Meet Scotty, our beloved Scottish Terrier mascot! This bronze statue is a popular photo spot and represents the Tartan spirit. Students often rub Scotty's nose for good luck before exams. Go Tartans!",
      audioDuration: "1:15"
    },
    {
      id: 10,
      name: "Stever House",
      shortName: "Stever",
      description: "Stever House is a freshman residence hall offering a tight-knit community experience. The building features suite-style living, study lounges, and various amenities that help first-year students transition to college life.",
      audioDuration: "1:45"
    }
  ],
  
  zh: [
    {
      id: 1,
      name: "Coulter 欢迎中心",
      shortName: "欢迎中心",
      description: "大家好！欢迎来到卡内基梅隆大学的校园游览，这趟旅程会从我们的Coulter 欢迎中心开始。首先来些关于CMU的基本信息，我们是一所以创造力、协作精神和解决实际问题而闻名的全球研究型大学。1900年由安德鲁·卡内基创立，如今已发展成为世界上最具创新力的学府之一。",
      audioDuration: "2:45"
    },
    {
      id: 2,
      name: "Tepper 商学院",
      shortName: "Tepper",
      description: "欢迎来到Tepper商学院，全球顶尖的商学院之一。这座以校友David Tepper命名的现代化建筑拥有尖端的研究设施和协作学习空间。我们的教学方法将分析严谨性与创造性思维相结合。",
      audioDuration: "2:30"
    },
    {
      id: 3,
      name: "Gates & Hillman 计算机科学学院",
      shortName: "Gates & Hillman",
      description: "Gates和Hillman中心是计算机科学学院的所在地，该学院一直被评为世界最佳之一。在这里，人工智能、机器人、机器学习和人机交互等领域的开创性研究每天都在进行。",
      audioDuration: "3:00"
    },
    {
      id: 4,
      name: "Sorrells 图书馆",
      shortName: "Sorrells",
      description: "Sorrells图书馆是工程学生的安静学习空间和研究中心。这座现代化设施提供协作空间、个人自习室和丰富的技术资源，以支持学术卓越。",
      audioDuration: "1:45"
    },
    {
      id: 5,
      name: "Hamerschlag 工程学院",
      shortName: "Hamerschlag",
      description: "Hamerschlag Hall是工程学院的所在地。这座历史建筑自1912年以来一直是无数创新的诞生地，从核科学到机器人技术。今天，它继续着工程卓越的传统。",
      audioDuration: "2:15"
    },
    {
      id: 6,
      name: "Baker 人文和社会科学学院",
      shortName: "Baker",
      description: "Baker Hall是Dietrich人文和社会科学学院的所在地，学生在这里探索心理学、历史、英语、哲学等学科。这里的跨学科方法使学生能够批判性地思考复杂的全球挑战。",
      audioDuration: "2:00"
    },
    {
      id: 7,
      name: "CFA 艺术学院",
      shortName: "CFA",
      description: "艺术学院是美国历史最悠久、最受尊敬的艺术项目之一，拥有世界一流的艺术、建筑、设计、戏剧和音乐课程。许多百老汇明星和著名艺术家都是从这里开始他们的旅程。",
      audioDuration: "2:30"
    },
    {
      id: 8,
      name: "The Fence 栅栏",
      shortName: "栅栏",
      description: "栅栏是CMU最珍贵的传统。学生组织在上面涂画以宣传活动，而且必须通宵守护才能获得涂画权。它已经被重新粉刷了超过50层！这个标志代表着我们校园社区的创造精神。",
      audioDuration: "1:30"
    },
    {
      id: 9,
      name: "Scotty 雕像",
      shortName: "Scotty",
      description: "来认识Scotty，我们可爱的苏格兰梗犬吉祥物！这座青铜雕像是热门的拍照地点，代表着Tartan精神。学生们常在考试前摸Scotty的鼻子祈求好运。加油Tartans！",
      audioDuration: "1:15"
    },
    {
      id: 10,
      name: "Stever 宿舍楼",
      shortName: "Stever",
      description: "Stever House是一座新生宿舍楼，提供紧密的社区体验。这座建筑采用套房式居住，设有学习休息室和各种设施，帮助一年级学生适应大学生活。",
      audioDuration: "1:45"
    }
  ]
};

// Background gradients for each stop (placeholder images)
const stopBackgrounds = [
  "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
  "linear-gradient(135deg, #c41230 0%, #8b0000 100%)",
  "linear-gradient(135deg, #2c3e50 0%, #3498db 100%)",
  "linear-gradient(135deg, #f5f5dc 0%, #deb887 100%)",
  "linear-gradient(135deg, #4a4a4a 0%, #2d2d2d 100%)",
  "linear-gradient(135deg, #8fbc8f 0%, #556b2f 100%)",
  "linear-gradient(135deg, #dda0dd 0%, #9932cc 100%)",
  "linear-gradient(135deg, #ffd700 0%, #ff8c00 100%)",
  "linear-gradient(135deg, #cd853f 0%, #8b4513 100%)",
  "linear-gradient(135deg, #87ceeb 0%, #4682b4 100%)"
];

export { tourStops, stopBackgrounds };
