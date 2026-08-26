export interface showReelI {
  title: string;
  subtitle?: string;
  description?: string;
  videoSrc?: string;
  vimeoId?: string;
  thumbnail: string;
  tags?: string[];
  githubUrl?: string;
  /** Closing slide — no video, custom CTA layout */
  isClosing?: boolean;
  quote?: string;
  supportingText?: string;
  stats: {
    views: number;
    likes: number;
    comments: number;
    repost: number;
  };
}

function vimeoThumb(id: string) {
  return `https://vumbnail.com/${id}_large.jpg`;
}

export const showRealData: showReelI[] = [
  {
    title: "INTRODUCTION",
    subtitle: "ABOUT ME",
    description:
      "Hello, I'm Annu — a software developer currently pursuing B.Tech (2nd year) at Anurag University. Building modern web experiences, scalable applications, and impactful digital products.",
    videoSrc: "/videos/intro-speaking.mp4",
    thumbnail: "/videos/intro-speaking.mp4",
    tags: ["Software Developer", "B.Tech", "Anurag University"],
    stats: { views: 0, likes: 0, comments: 0, repost: 0 },
  },
  {
    title: "SCRIBEMIND",
    subtitle: "AI STUDY PLATFORM",
    description:
      "The future of decentralized ed-tech. A high-fidelity learning ecosystem that transforms PDFs into AI-powered notes, flashcards, quizzes, and personalized learning experiences.",
    videoSrc: "/videos/scribemind-demo.mp4",
    thumbnail: "/videos/scribemind-demo.mp4",
    tags: ["React", "Java", "AI", "Tailwind CSS"],
    githubUrl: "https://github.com/annudewasi07/ScribeMind",
    stats: { views: 0, likes: 0, comments: 0, repost: 0 },
  },
  {
    title: "FIXORA AI",
    subtitle: "AI DEBUGGING WORKSPACE",
    description:
      "AI-powered code debugging and learning workspace with intelligent execution, code explanations, optimization, coding challenges, project history, and an interactive AI coding mentor.",
    videoSrc: "/videos/fixora-demo.mp4",
    thumbnail: "/videos/fixora-demo.mp4",
    tags: ["React", "Python", "Gemini AI", "Firebase"],
    githubUrl: "https://github.com/annudewasi07/FIXORA-AI",
    stats: { views: 0, likes: 0, comments: 0, repost: 0 },
  },
  {
    title: "EDUMITHRA",
    subtitle: "PERSONALIZED LEARNING",
    description:
      "AI-powered personalized learning platform featuring adaptive roadmaps, AI tutoring, quizzes, analytics, gamification, and intelligent student progress tracking.",
    videoSrc: "/videos/edumithra-demo.mp4",
    thumbnail: "/videos/edumithra-demo.mp4",
    tags: ["Java", "React", "AI Tutor", "Analytics"],
    githubUrl: "https://github.com/annudewasi07/EDUMITHRA",
    stats: { views: 0, likes: 0, comments: 0, repost: 0 },
  },
  {
    title: "THE FUTURE",
    subtitle: "LEARNING • BUILDING • EVOLVING",
    isClosing: true,
    quote: "Still learning. Still building. The best projects are yet to come.",
    supportingText:
      "Computer Science Student • AI & Full Stack Developer",
    thumbnail: "",
    stats: { views: 0, likes: 0, comments: 0, repost: 0 },
  },
];
