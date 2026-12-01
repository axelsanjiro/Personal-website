export const profile = {
  name: "Axel Sanjiro Yang",
  shortName: "Axel",
  role: "Computer Science Student — Intelligent Systems",
  university: "BINUS University",
  email: "axelsanjiro@gmail.com",
  github: "https://github.com/axelsanjiro",
  linkedin: "https://www.linkedin.com/in/axelsanjiro/",
  // Served from /public. Replace the file there to update the CV.
  cv: "/Axel-Sanjiro-Yang-CV.pdf",
  cvFileName: "Axel Sanjiro Yang - CV.pdf",
};

export const hero = {
  greeting: "Axel Sanjiro Yang",
  headlineLead: "I build machine learning systems that turn",
  headlineAccent: "messy data",
  headlineTail: "into decisions.",
  subheadline:
    "Third-year Computer Science student at BINUS University, specializing in Intelligent Systems.",
  // Cycled in the hero as a small typing animation
  rotatingWords: [
    "machine learning",
    "predictive modeling",
    "data pipelines",
    "AI systems",
  ],
};

export const about = {
  paragraphs: [
    "I'm a third-year Computer Science student at BINUS University, specializing in Intelligent Systems, and my focus is machine learning that performs reliably beyond the notebook. I work mainly in Python, using Scikit-learn, TensorFlow, and Keras for predictive modeling, with Pandas and NumPy for the data engineering around them. I care about the whole lifecycle, from cleaning messy datasets to validating that the predictions hold up.",
  ],
  // Shown as a small side panel next to the bio
  focus: [
    "Machine learning and predictive modeling",
    "Model evaluation and validation",
    "Data cleaning and feature work",
    "Applied AI system development",
  ],
};

export type Skill = {
  category: string;
  blurb: string;
  items: string[];
};

export const skills: Skill[] = [
  {
    category: "Programming Languages",
    blurb: "What I write day to day.",
    items: ["Python", "JavaScript", "SQL", "Java"],
  },
  {
    category: "Data & Machine Learning",
    blurb: "Cleaning the data, then building and training models on it.",
    items: [
      "Scikit-learn",
      "TensorFlow/Keras",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "OpenCV",
      "spaCy",
    ],
  },
  {
    category: "Tools & Platform",
    blurb: "Where the work gets written, tracked, and shared.",
    items: ["Git", "GitHub", "VS Code", "Jupyter Notebook"],
  },
  {
    category: "Frameworks & Libraries",
    blurb: "Getting a model in front of someone.",
    items: ["ReactJS", "Tailwind CSS", "FastAPI", "Streamlit"],
  },
];

// Tabs shown above the project grid, in display order. "All" is added by the component.
export const projectCategories = [
  "Machine Learning",
  "NLP & Speech",
  "Computer Vision",
  "Web & Apps",
] as const;

export type ProjectCategory = (typeof projectCategories)[number];

export type Project = {
  title: string;
  summary: string;
  description: string;
  tags: string[];
  year: string;
  category: ProjectCategory;
  link?: string;
  repo?: string;
};

export const projects: Project[] = [
  {
    title: "Notulen Live: Real-Time Meeting Minutes",
    summary: "Writes meeting minutes live, offline on a laptop CPU",
    description:
      "Transcribes a meeting while people talk and labels who said what, with no cloud speech API. Silero VAD cuts the speech segments, faster-whisper runs two passes (base for a quick preview, small for the final text), and SpeechBrain ECAPA-TDNN matches each voice to enrolled participants. FastAPI streams it over WebSocket to a React UI, where the minutes can be edited and exported to .md, .txt, or .docx.",
    tags: ["Python", "faster-whisper", "SpeechBrain", "FastAPI", "React"],
    year: "2026",
    category: "NLP & Speech",
    repo: "https://github.com/axelsanjiro/Automated-Notulen-Live",
  },
  {
    title: "Flood Risk Early Warning (Hydrovates)",
    summary: "Predicts flood risk from open weather data",
    description:
      "Built for the International Science and Invention Fair (ISIF) to warn flood-prone communities before conditions get worse, without costly sensors. Open-Meteo weather data becomes rolling 1 to 24 hour rainfall features, and a soft-voting ensemble of Random Forest and XGBoost returns flood probability, risk level, and severity through a FastAPI endpoint.",
    tags: ["Python", "Scikit-learn", "XGBoost", "FastAPI"],
    year: "2026",
    category: "Machine Learning",
    repo: "https://github.com/axelsanjiro/hydrovates-prediction-model",
  },
  {
    title: "Pit Lane: F1 Pomodoro Timer",
    summary: "A study timer styled as a race weekend",
    description:
      "Focus sessions run like laps: a car drives down the track as the timer counts down, a checkered flag marks each switch to a break, and tasks get tyre-shaped checkboxes. A full-screen cockpit view hides everything but the timer, and guest mode keeps sessions and tasks in the browser, so it works offline with no account.",
    tags: ["TypeScript", "Next.js", "Tailwind CSS", "Framer Motion"],
    year: "2026",
    category: "Web & Apps",
    repo: "https://github.com/axelsanjiro/f1-pomodoro-timer",
  },
  {
    title: "Handwritten Prescription Word Classification",
    summary: "Decodes doctors' handwriting on a plain CPU",
    description:
      "Most handwriting OCR needs a GPU. With two teammates, I fused HoG, LBP, Gabor, and Zernike descriptors through PCA into an RBF SVM, trained on 4,680 prescription images across 78 medicine classes: 76.41% accuracy and 76.68% macro F1, in under 49 seconds on an Intel i5.",
    tags: ["Python", "OpenCV", "Scikit-learn"],
    year: "2026",
    category: "Computer Vision",
    repo: "https://github.com/axelsanjiro/research-methodology-project",
    link: "https://handwritten-prescription-word-recognition.streamlit.app/",
  },
  {
    title: "Credit Scoring & Risk Analytics",
    summary: "Turns lending data into FICO-like risk scores",
    description:
      "Scores loan applicants by default probability, split temporally so future data never leaks backwards into training. XGBoost, calibrated so a predicted 5% risk matches a real 5% default rate, with SHAP explaining each score and a FastAPI endpoint behind a Streamlit dashboard.",
    tags: ["Python", "XGBoost", "FastAPI", "Streamlit"],
    year: "2026",
    category: "Machine Learning",
    repo: "https://github.com/axelsanjiro/Credit-Scoring-and-Risk-Analytics",
  },
  {
    title: "Supply Chain Demand Forecasting",
    summary: "Forecasts weekly demand to size inventory",
    description:
      "Ordering too much ties up cash, ordering too little loses the sale. A Random Forest regressor predicts weekly demand from pricing and promotional data, and the Streamlit app updates the forecast as you change those inputs.",
    tags: ["Python", "Scikit-learn", "Streamlit"],
    year: "2026",
    category: "Machine Learning",
    repo: "https://github.com/axelsanjiro/supply-chain-demand-forecasting",
    link: "https://supply-chain-demand-forecasting.streamlit.app/",
  },
  {
    title: "Emotion Classification from Spotify Lyrics",
    summary: "Sorts song lyrics into six emotions",
    description:
      "Classifies Spotify lyrics into six emotion categories with TF-IDF features and a LinearSVC classifier. The Streamlit app explores the dataset and predicts on any lyrics you paste in.",
    tags: ["Python", "NLP", "Scikit-learn", "Streamlit"],
    year: "2026",
    category: "NLP & Speech",
    repo: "https://github.com/axelsanjiro/song-sentiment-analysis",
    link: "https://song-sentiment-analysis.streamlit.app/",
  },
  {
    title: "Content Based Classification Blocking System",
    summary: "Flags distracting articles as you read them",
    description:
      "Sorts news into work-related categories (business, technology, politics) and distracting ones (sports, entertainment), then simulates blocking the second group. spaCy and TF-IDF feed Logistic Regression and Naive Bayes, wrapped in a Streamlit dashboard with tuning and a live demo.",
    tags: ["Python", "NLP", "spaCy", "Scikit-learn"],
    year: "2026",
    category: "NLP & Speech",
    repo:
      "https://github.com/axelsanjiro/content-based-classification-blocking-system",
    link:
      "https://content-based-classification-blocking-system.streamlit.app/",
  },
];

export const navLinks = [
  { href: "#about", label: "About", id: "about" },
  { href: "#skills", label: "Skills", id: "skills" },
  { href: "#projects", label: "Projects", id: "projects" },
  { href: "#contact", label: "Contact", id: "contact" },
];
