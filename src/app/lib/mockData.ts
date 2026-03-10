export interface User {
  id: string;
  name: string;
  email: string;
  role: "student" | "instructor" | "admin";
  avatar?: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  instructor: {
    id: string;
    name: string;
    avatar: string;
    bio: string;
  };
  category: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  price: number;
  rating: number;
  reviewCount: number;
  students: number;
  duration: string;
  lessons: number;
  isFeatured?: boolean;
  previewVideo?: string;
  whatYouWillLearn: string[];
  requirements: string[];
}

export interface Lesson {
  id: string;
  courseId: string;
  title: string;
  description: string;
  duration: string;
  videoUrl: string;
  notes?: string;
  resources?: {
    name: string;
    url: string;
    type: string;
  }[];
  completed?: boolean;
}

export interface Enrollment {
  id: string;
  courseId: string;
  userId: string;
  enrolledAt: string;
  progress: number;
  lastAccessed?: string;
  completed?: boolean;
  certificateUrl?: string;
}

export interface Review {
  id: string;
  courseId: string;
  userId: string;
  userName: string;
  userAvatar: string;
  rating: number;
  comment: string;
  date: string;
}

export const mockCourses: Course[] = [
  {
    id: "1",
    title: "Complete Web Development Bootcamp 2026",
    description: "Master web development from scratch. Learn HTML, CSS, JavaScript, React, Node.js, and more. Build real-world projects and become a professional web developer.",
    thumbnail: "https://images.unsplash.com/photo-1557324232-b8917d3c3dcb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXZlbG9wbWVudCUyMGNvZGluZ3xlbnwxfHx8fDE3NzMwOTQ3Mzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    instructor: {
      id: "inst1",
      name: "Sarah Johnson",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
      bio: "Full-stack developer with 10+ years of experience. Passionate about teaching and helping students succeed."
    },
    category: "Development",
    level: "Beginner",
    price: 89.99,
    rating: 4.8,
    reviewCount: 12453,
    students: 45230,
    duration: "42 hours",
    lessons: 312,
    isFeatured: true,
    whatYouWillLearn: [
      "Build responsive websites with HTML, CSS, and JavaScript",
      "Master React and modern frontend development",
      "Create backend APIs with Node.js and Express",
      "Work with databases like MongoDB and PostgreSQL",
      "Deploy applications to production",
      "Build a complete full-stack project portfolio"
    ],
    requirements: [
      "Basic computer skills",
      "No prior programming experience needed",
      "A computer with internet connection"
    ]
  },
  {
    id: "2",
    title: "Business Strategy & Leadership Masterclass",
    description: "Learn proven strategies to lead teams, make strategic decisions, and drive business growth from industry experts.",
    thumbnail: "https://images.unsplash.com/photo-1758518732175-5d608ba3abdf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG1lZXRpbmclMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzczMDg1MjY4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    instructor: {
      id: "inst2",
      name: "Michael Chen",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
      bio: "Former CEO and business consultant with 20+ years of leadership experience in Fortune 500 companies."
    },
    category: "Business",
    level: "Intermediate",
    price: 129.99,
    rating: 4.9,
    reviewCount: 8932,
    students: 32100,
    duration: "28 hours",
    lessons: 156,
    isFeatured: true,
    whatYouWillLearn: [
      "Develop effective leadership skills",
      "Create winning business strategies",
      "Manage and motivate high-performing teams",
      "Make data-driven decisions",
      "Navigate organizational change",
      "Build sustainable competitive advantages"
    ],
    requirements: [
      "Basic business knowledge helpful",
      "Interest in leadership and management",
      "Willingness to apply concepts to real scenarios"
    ]
  },
  {
    id: "3",
    title: "UI/UX Design: From Beginner to Pro",
    description: "Master user interface and user experience design. Learn Figma, design principles, user research, prototyping, and create stunning designs.",
    thumbnail: "https://images.unsplash.com/photo-1765410848006-ec681298557d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNpZ24lMjBncmFwaGljcyUyMGNyZWF0aXZlfGVufDF8fHx8MTc3MzA5MzkyOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    instructor: {
      id: "inst3",
      name: "Emily Rodriguez",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
      bio: "Senior Product Designer at top tech companies. Specialized in creating user-centered digital experiences."
    },
    category: "Design",
    level: "Beginner",
    price: 79.99,
    rating: 4.7,
    reviewCount: 10234,
    students: 38900,
    duration: "35 hours",
    lessons: 243,
    whatYouWillLearn: [
      "Master Figma and design tools",
      "Understand UX research and user psychology",
      "Create wireframes and prototypes",
      "Design responsive and accessible interfaces",
      "Build a professional design portfolio",
      "Collaborate with developers effectively"
    ],
    requirements: [
      "No design experience required",
      "Computer with Figma installed",
      "Creative mindset and attention to detail"
    ]
  },
  {
    id: "4",
    title: "Data Science & Machine Learning A-Z",
    description: "Complete data science bootcamp. Learn Python, statistics, data visualization, machine learning, and AI to become a data scientist.",
    thumbnail: "https://images.unsplash.com/photo-1666875753105-c63a6f3bdc86?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwc2NpZW5jZSUyMGFuYWx5dGljc3xlbnwxfHx8fDE3NzMxMTE3NzB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    instructor: {
      id: "inst4",
      name: "Dr. James Wilson",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
      bio: "PhD in Computer Science, Data Scientist with expertise in ML/AI. Published researcher and industry practitioner."
    },
    category: "Data Science",
    level: "Intermediate",
    price: 99.99,
    rating: 4.9,
    reviewCount: 15678,
    students: 52340,
    duration: "48 hours",
    lessons: 387,
    isFeatured: true,
    whatYouWillLearn: [
      "Master Python for data science",
      "Perform statistical analysis and hypothesis testing",
      "Create compelling data visualizations",
      "Build machine learning models",
      "Work with neural networks and deep learning",
      "Complete real-world data science projects"
    ],
    requirements: [
      "Basic programming knowledge helpful",
      "Understanding of high school mathematics",
      "Computer with Python installed"
    ]
  },
  {
    id: "5",
    title: "Digital Marketing Mastery 2026",
    description: "Complete digital marketing course covering SEO, social media, content marketing, email marketing, PPC, and analytics to grow any business online.",
    thumbnail: "https://images.unsplash.com/photo-1562577309-4932fdd64cd1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwbWFya2V0aW5nJTIwc29jaWFsfGVufDF8fHx8MTc3MzEyNzE3OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    instructor: {
      id: "inst5",
      name: "Lisa Anderson",
      avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&h=100&fit=crop",
      bio: "Digital marketing strategist with 12+ years experience. Helped 100+ businesses grow their online presence."
    },
    category: "Marketing",
    level: "Beginner",
    price: 69.99,
    rating: 4.6,
    reviewCount: 9876,
    students: 28450,
    duration: "32 hours",
    lessons: 198,
    whatYouWillLearn: [
      "Master SEO and rank on Google",
      "Run profitable social media campaigns",
      "Create engaging content that converts",
      "Build effective email marketing campaigns",
      "Manage PPC advertising on Google and Facebook",
      "Analyze and optimize marketing performance"
    ],
    requirements: [
      "No prior marketing experience needed",
      "Basic computer and internet skills",
      "Willingness to practice strategies"
    ]
  },
  {
    id: "6",
    title: "Professional Photography Masterclass",
    description: "Learn photography from beginner to professional. Master camera settings, composition, lighting, editing, and build a photography business.",
    thumbnail: "https://images.unsplash.com/photo-1532272278764-53cd1fe53f72?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaG90b2dyYXBoeSUyMGNhbWVyYSUyMGxlbnN8ZW58MXx8fHwxNzczMTQwMTI0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    instructor: {
      id: "inst6",
      name: "David Martinez",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
      bio: "Award-winning photographer and educator. 15+ years of experience in commercial and artistic photography."
    },
    category: "Photography",
    level: "Beginner",
    price: 59.99,
    rating: 4.8,
    reviewCount: 7234,
    students: 19800,
    duration: "26 hours",
    lessons: 167,
    whatYouWillLearn: [
      "Master manual camera settings",
      "Understand composition and framing",
      "Work with natural and artificial lighting",
      "Edit photos professionally in Lightroom and Photoshop",
      "Shoot different photography genres",
      "Start and grow a photography business"
    ],
    requirements: [
      "A camera (DSLR, mirrorless, or smartphone)",
      "No photography experience needed",
      "Passion for visual storytelling"
    ]
  },
  {
    id: "7",
    title: "Complete Fitness & Nutrition Guide",
    description: "Transform your body and health. Learn proper exercise techniques, nutrition science, meal planning, and build sustainable fitness habits.",
    thumbnail: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXRuZXNzJTIwZXhlcmNpc2UlMjB3b3Jrb3V0fGVufDF8fHx8MTc3MzEzMDE4MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    instructor: {
      id: "inst7",
      name: "Jessica Thompson",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop",
      bio: "Certified personal trainer and nutritionist. Helped thousands achieve their fitness goals sustainably."
    },
    category: "Health & Fitness",
    level: "Beginner",
    price: 49.99,
    rating: 4.7,
    reviewCount: 5432,
    students: 15670,
    duration: "18 hours",
    lessons: 124,
    whatYouWillLearn: [
      "Design effective workout programs",
      "Master proper exercise form and technique",
      "Understand nutrition science and macros",
      "Create personalized meal plans",
      "Build sustainable healthy habits",
      "Track progress and stay motivated"
    ],
    requirements: [
      "No fitness experience required",
      "Basic equipment or gym access helpful",
      "Commitment to your health journey"
    ]
  },
  {
    id: "8",
    title: "Music Production & Audio Engineering",
    description: "Learn to produce professional music. Master DAWs, mixing, mastering, sound design, and music theory to create your own tracks.",
    thumbnail: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMHByb2R1Y3Rpb24lMjBzdHVkaW98ZW58MXx8fHwxNzczMDg5Mzc3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    instructor: {
      id: "inst8",
      name: "Marcus Williams",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop",
      bio: "Professional music producer and audio engineer. Worked with major artists and labels for 12+ years."
    },
    category: "Music",
    level: "Intermediate",
    price: 84.99,
    rating: 4.8,
    reviewCount: 6789,
    students: 22340,
    duration: "38 hours",
    lessons: 267,
    whatYouWillLearn: [
      "Master DAWs like Ableton, FL Studio, or Logic Pro",
      "Create professional beats and melodies",
      "Mix and master your tracks",
      "Understand music theory essentials",
      "Design unique sounds and synthesizers",
      "Collaborate and release music professionally"
    ],
    requirements: [
      "Computer with DAW software",
      "Basic music listening skills",
      "Headphones or studio monitors"
    ]
  },
  {
    id: "9",
    title: "Artificial Intelligence & Deep Learning",
    description: "Master AI and deep learning. Build neural networks, work with TensorFlow and PyTorch, and create intelligent applications.",
    thumbnail: "https://images.unsplash.com/photo-1697577418970-95d99b5a55cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpZmljaWFsJTIwaW50ZWxsaWdlbmNlJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NzMxMzc3ODl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    instructor: {
      id: "inst9",
      name: "Dr. Priya Sharma",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop",
      bio: "AI researcher and engineer with PhD in Machine Learning. Leading expert in deep learning and neural networks."
    },
    category: "Artificial Intelligence",
    level: "Advanced",
    price: 149.99,
    rating: 4.9,
    reviewCount: 8901,
    students: 31230,
    duration: "52 hours",
    lessons: 412,
    isFeatured: true,
    whatYouWillLearn: [
      "Build neural networks from scratch",
      "Master TensorFlow and PyTorch",
      "Implement computer vision applications",
      "Create natural language processing models",
      "Work with GANs and reinforcement learning",
      "Deploy AI models to production"
    ],
    requirements: [
      "Strong Python programming skills",
      "Understanding of linear algebra and calculus",
      "Machine learning fundamentals"
    ]
  }
];

export const mockLessons: Lesson[] = [
  {
    id: "l1",
    courseId: "1",
    title: "Introduction to Web Development",
    description: "Get started with web development and understand what you'll learn in this course.",
    duration: "12:34",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    notes: "Welcome to the course! In this lesson, we'll cover the roadmap and what to expect.",
    resources: [
      { name: "Course Roadmap.pdf", url: "#", type: "pdf" },
      { name: "Setup Guide.pdf", url: "#", type: "pdf" }
    ]
  },
  {
    id: "l2",
    courseId: "1",
    title: "HTML Basics",
    description: "Learn the fundamentals of HTML including tags, elements, and semantic markup.",
    duration: "18:45",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    notes: "HTML is the foundation of web development. Practice creating semantic markup."
  },
  {
    id: "l3",
    courseId: "1",
    title: "CSS Fundamentals",
    description: "Master CSS styling, selectors, box model, and responsive design principles.",
    duration: "22:10",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  }
];

export const mockReviews: Review[] = [
  {
    id: "r1",
    courseId: "1",
    userId: "u1",
    userName: "John Doe",
    userAvatar: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=100&h=100&fit=crop",
    rating: 5,
    comment: "Excellent course! Sarah is an amazing instructor. I went from knowing nothing about web development to building my own websites. Highly recommended!",
    date: "2026-03-05"
  },
  {
    id: "r2",
    courseId: "1",
    userId: "u2",
    userName: "Maria Garcia",
    userAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    rating: 5,
    comment: "Best web development course I've taken. The projects are practical and the explanations are clear.",
    date: "2026-03-01"
  },
  {
    id: "r3",
    courseId: "1",
    userId: "u3",
    userName: "Alex Kim",
    userAvatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop",
    rating: 4,
    comment: "Great content overall. Would love to see more advanced React topics covered.",
    date: "2026-02-28"
  }
];

// Helper functions for localStorage
export const getStorageItem = <T,>(key: string, defaultValue: T): T => {
  if (typeof window === 'undefined') return defaultValue;
  const item = localStorage.getItem(key);
  return item ? JSON.parse(item) : defaultValue;
};

export const setStorageItem = <T,>(key: string, value: T): void => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(key, JSON.stringify(value));
};

// Initialize default user and enrollments
export const initializeMockData = () => {
  const currentUser = getStorageItem<User | null>("currentUser", null);
  if (!currentUser) {
    const defaultUser: User = {
      id: "user1",
      name: "Demo Student",
      email: "demo@academylearn.com",
      role: "student",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop"
    };
    setStorageItem("currentUser", defaultUser);
  }

  const enrollments = getStorageItem<Enrollment[]>("enrollments", []);
  if (enrollments.length === 0) {
    const defaultEnrollments: Enrollment[] = [
      {
        id: "e1",
        courseId: "1",
        userId: "user1",
        enrolledAt: "2026-02-15",
        progress: 35,
        lastAccessed: "2026-03-09"
      },
      {
        id: "e2",
        courseId: "4",
        userId: "user1",
        enrolledAt: "2026-02-20",
        progress: 12,
        lastAccessed: "2026-03-08"
      }
    ];
    setStorageItem("enrollments", defaultEnrollments);
  }

  const wishlist = getStorageItem<string[]>("wishlist", []);
  if (wishlist.length === 0) {
    setStorageItem("wishlist", ["3", "9"]);
  }
};
