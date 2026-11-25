// ============================================================
//  EDIT YOUR CONTENT HERE — the whole site reads from this file.
//  Replace profile photo: public/profile.jpg
//  Replace resume:        public/resume.pdf
// ============================================================

export const profile = {
  name: "Vishal Kumar",
  firstName: "Vishal",
  logo: "VK",
  titles: [
    "Software Developer",
    "Full Stack Developer",
    "AI/ML Enthusiast",
  ],
  headline: "Building modern web applications and intelligent AI-powered solutions.",
  intro:
    "I am a passionate Software Developer and AI enthusiast focused on creating practical, scalable, and user-friendly applications.",
  location: "Greater Noida, Uttar Pradesh, India",
  email: "vishalkashyap945869@gmail.com",
  phone: "+91-9458692023",
  github: "https://github.com/codervishalkashyap",
  linkedin: "https://www.linkedin.com/in/vishal-kumar-b9242a308",
  photo: "/profile.jpg",
  resume: "/resume.pdf",
  resumeFileName: "Vishal_Kumar_Resume.pdf",
  status: "Open to fresher roles · Graduating 2027",
};

export const nav = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const about = {
  paragraphs: [
    "I'm a B.Tech student in Computer Science and Engineering (Artificial Intelligence) at NIET, Greater Noida, graduating in 2027. I enjoy turning ideas into working software across the stack — from responsive React interfaces to Node.js APIs and Python-based AI services.",
    "My projects include a MERN + TypeScript AI Mock Interview Platform, a real-time chat application, and an NLP-powered resume ATS scorer. Along the way I've built a strong foundation in Data Structures and Algorithms, OOP and DBMS, and solved 250+ DSA problems on LeetCode and GeeksforGeeks.",
    "I'm looking for a fresher Software Developer or Full Stack Developer role where I can contribute to real products, learn from experienced engineers, and keep growing.",
  ],
  quickFacts: [
    { label: "Degree", value: "B.Tech CSE (AI)" },
    { label: "College", value: "NIET, Greater Noida" },
    { label: "Graduating", value: "2027" },
    { label: "DSA Solved", value: "250+" },
  ],
};

export const skills = [
  {
    category: "Frontend",
    icon: "Layout",
    items: ["HTML5", "CSS3", "JavaScript", "React.js"],
    note: "Responsive, accessible interfaces with component-driven React.",
  },
  {
    category: "Backend",
    icon: "Server",
    items: ["Node.js", "Express.js", "REST APIs"],
    note: "API design, authentication and server-side logic.",
  },
  {
    category: "Database",
    icon: "Database",
    items: ["MongoDB", "SQL"],
    note: "Schema design and data management for web apps.",
  },
  {
    category: "Languages",
    icon: "Code2",
    items: ["Python", "C++", "JavaScript", "TypeScript"],
    note: "Problem solving in C++ and Python; typed JS with TypeScript.",
  },
  {
    category: "AI / ML",
    icon: "BrainCircuit",
    items: ["Machine Learning", "NLP", "LLMs", "Pandas", "NumPy", "Matplotlib"],
    note: "NLP preprocessing, data analysis and LLM-powered features.",
  },
  {
    category: "Core Concepts",
    icon: "Binary",
    items: ["Data Structures & Algorithms", "OOP", "DBMS", "Computer Networks"],
    note: "250+ DSA problems solved on LeetCode and GeeksforGeeks.",
  },
  {
    category: "Tools",
    icon: "Wrench",
    items: ["Git", "GitHub", "VS Code", "Jupyter Notebook", "Google Colab"],
    note: "Version control and everyday developer workflow.",
  },
];

// Add a `live: "https://..."` field to any project to show a working Live Demo button.
// Projects without `live` show a disabled "Demo coming soon" state instead of a dead link.
export const projects = [
  {
    title: "AI Mock Interview Platform",
    description:
      "A full-stack web app that helps users practice interviews. It generates role-based questions with generative AI, accepts answers, and returns AI-powered feedback so users can improve their interview performance.",
    highlights: [
      "Role-based interview and AI-driven question generation",
      "Real-time feedback analysis on user answers",
      "MongoDB data layer with REST APIs between frontend and backend",
    ],
    stack: ["React.js", "Vite", "TypeScript", "Node.js", "Express.js", "MongoDB"],
    github: "https://github.com/codervishalkashyap/AI-Mock-Interview-Platform",
    live: "",
    featured: true,
  },
  {
    title: "AI Resume ATS Scorer",
    description:
      "An AI-powered resume analysis tool that compares a resume against a job description and returns ATS-related insights with improvement suggestions.",
    highlights: [
      "Semantic matching of resume vs. job description using sentence embeddings",
      "LLM-generated suggestions via the Groq API",
      "FastAPI backend with a Streamlit interface and Supabase storage",
    ],
    stack: ["Python", "FastAPI", "Streamlit", "NLP", "Sentence Transformers", "Groq API", "Supabase"],
    github: "https://github.com/codervishalkashyap/AI-Resume-ATS-Scorer",
    live: "",
    featured: true,
  },
  {
    title: "Quick Chat App",
    description:
      "A real-time chat application built for smooth communication between users, with a Node.js and MongoDB backend that manages accounts and chat history.",
    highlights: [
      "Instant messaging with user authentication",
      "Online/offline status and media sharing",
      "Persistent chat history stored in MongoDB",
    ],
    stack: ["React.js", "Node.js", "Express.js", "MongoDB"],
    github: "https://github.com/codervishalkashyap",
    live: "",
    featured: false,
  },
];

export const education = [
  {
    degree: "B.Tech in Computer Science and Engineering (Artificial Intelligence)",
    school: "Noida Institute of Engineering and Technology (NIET), Greater Noida",
    period: "Jul 2023 – Present (Graduating 2027)",
    detail: "CGPA: 7.3",
  },
  {
    degree: "Class XII (Senior Secondary)",
    school: "",
    period: "",
    detail: "Percentage: 73%",
  },
  {
    degree: "Class X (Secondary)",
    school: "",
    period: "",
    detail: "Percentage: 67%",
  },
];

export const extras = {
  examNote: "JEE Main Percentage: 87%",
  certifications: [
    "Coursera – Use Canva to Create Desktop and Mobile-friendly Web Pages",
    "Infosys – Deep Learning for Developers",
    "Infosys – Building Machine Learning Systems with TensorFlow",
    "HP-Life – Data Science and Analytics",
  ],
  activity: {
    title: "Advanced Python Workshop (NIET)",
    period: "15 Aug 2025 – 30 Aug 2025",
    detail:
      "15-day workshop covering OOP, file handling, NumPy, Pandas and Matplotlib, applied through hands-on exercises in Jupyter Notebook.",
  },
};

export const objective = {
  text:
    "CSE (AI) student with hands-on experience building full-stack and AI-powered applications using C++, Python, JavaScript, React.js, Node.js, Express.js, MongoDB and REST APIs. Seeking a fresher Software Developer / Full Stack Developer role to apply my skills in frontend, backend, API integration, debugging and testing while growing as an engineer.",
  strengths: [
    { icon: "Layers", title: "Full-Stack Mindset", text: "Comfortable across React frontends, Node/Express APIs and MongoDB." },
    { icon: "Sparkles", title: "AI-Assisted Development", text: "Integrates LLMs and NLP into practical, user-facing features." },
    { icon: "Puzzle", title: "Problem Solving", text: "250+ DSA problems solved; strong in algorithms, OOP and DBMS." },
    { icon: "Users", title: "Teamwork & Communication", text: "Collaborative, clear communicator, and a creative problem solver." },
  ],
};
