export type JourneyItem = {
  year: string
  title: string
  text: string
}

export type SkillGroup = {
  title: string
  items: string[]
}

// [name, role, iconUrl]
export type TechStackItem = [string, string, string]

export type ExperienceItem = {
  role: string
  period: string
  place: string
  text: string
}

export type ProjectItem = {
  number: string
  title: string
  subtitle: string
  description: string
  stack: string[]
  image: string
  scene: string
  link? : string
}

export const journey: JourneyItem[] = [
  {
    year: '2019',
    title: 'FIRST SPAWN POINT',
    text: 'Started modding games to understand how systems talk to each other — the first taste of gameplay logic and code.',
  },
  {
    year: '2020',
    title: 'INTO THE MACHINE',
    text: 'Went deep into Python and machine learning fundamentals regression, classifiers, and the first trained model that actually worked.',
  },
  {
    year: '2021',
    title: 'SHIPPING PIXELS',
    text: 'Built and shipped a first playable prototype in Unity learned that a fun game is 10% idea, 90% iteration.',
  },
  {
    year: '2023',
    title: 'AI MEETS GAMEPLAY',
    text: 'Combined both worlds: trained behavior models for NPCs and used procedural generation to build levels that write themselves.',
  },
  {
    year: '2026',
    title: 'NEXT CHAPTER',
    text: 'Now building intelligent systems and interactive worlds from LLM-powered agents to real-time game AI.',
  },
]

export const skillGroups: SkillGroup[] = [
  {
    title: 'AI / ML',
    items: [
      'Python',
      'PyTorch',
      'TensorFlow',
      'LLM Fine-Tuning',
      'Prompt Engineering',
      'Computer Vision',
      'Reinforcement Learning',
      'NLP',
    ],
  },
  {
    title: 'GAME DEV',
    items: [
      'C++',
      'C#',
      'Unity',
      'Unreal Engine',
      'Godot',
      'Gameplay Programming',
      'Shader (HLSL/GLSL)',
      'Behavior Trees',
    ],
  },
  {
    title: 'SYSTEM & INFRA',
    items: [
      'LangChain',
      'Vector Databases',
      'Model Serving',
      'Docker',
      'MLOps',
      'Weights & Biases',
      'CI/CD for ML',
    ],
  },
  {
    title: 'TOOLS & PIPELINE',
    items: [
      'Git',
      'Blender',
      'Unity Profiler',
      'Perforce',
      'Ray',
      'FastAPI',
    ],
  },
]

export const techStack: TechStackItem[] = [
  ['Python', 'Core AI Language', 'https://cdn.simpleicons.org/python'],
  ['PyTorch', 'Deep Learning Framework', 'https://cdn.simpleicons.org/pytorch'],
  ['Unity', 'Game Engine', 'https://cdn.simpleicons.org/unity'],
  ['Unreal Engine', 'Game Engine (C++)', 'https://cdn.simpleicons.org/unrealengine'],
  ['Hugging Face', 'Model Hub & LLMs', 'https://cdn.simpleicons.org/huggingface'],
  ['Docker', 'Model Deployment', 'https://cdn.simpleicons.org/docker'],
  ['C#', 'Gameplay Scripting', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg'],
  ['Blender', '3D Asset Pipeline', 'https://cdn.simpleicons.org/blender'],
]

export const experience: ExperienceItem[] = [
  {
    role: 'AI ENGINEER',
    period: '2024 — NOW',
    place: 'Nova Labs',
    text: 'Building and fine-tuning LLM pipelines, designing agent workflows, and deploying models into production at scale.',
  },
  {
    role: 'GAMEPLAY PROGRAMMER',
    period: '2022 — 2024',
    place: 'Pixel Forge Studio',
    text: 'Built core gameplay systems in Unreal Engine and designed AI-driven NPC behavior using behavior trees and pathfinding.',
  },
  {
    role: 'ML RESEARCH INTERN',
    period: '2021 — 2022',
    place: 'Cortex Research',
    text: 'Trained and evaluated computer vision models for real-time object detection, focused on reducing inference latency.',
  },
  {
    role: 'INDIE GAME DEV',
    period: '2020 — 2021',
    place: 'Self-Directed',
    text: 'Designed and shipped a solo 2D platformer end-to-end gameplay, level design, and procedural systems.',
  },
]

export const projects: ProjectItem[] = [
  {
    number: '01',
    title: 'PHISHING WEBSITE DETECTOR',
    subtitle: 'TF-IDF + BERT Representation',
    description:
      'End-to-end phishing website detection system combining TF-IDF features and BERT contextual embeddings, evaluated across machine learning, ensemble learning, and transformer fine-tuning approaches.',
    stack: ['Python', 'BERT', 'TF-IDF', 'Jupyter Notebook'],
    image: 'project-nebula-ai.png',
    scene: 'AI SECURITY',
    link: "https://github.com/JhonDoeTheUnkown/Phishing-Website-Detection-Using-Contextual-TF-IDF-BERT-Representation-on-URLs"
  },
  {
    number: '02',
    title: 'PIMA DIABETES PREDICTOR',
    subtitle: 'Pima Indians Diabetes Prediction',
    description:
      'End-to-end machine learning project for diabetes prediction using the Pima Indians Diabetes Dataset, including EDA, preprocessing, logistic regression modeling, ROC-AUC evaluation, and cross-validation.',
    stack: ['Python', 'Scikit-learn', 'EDA', 'Jupyter Notebook'],
    image: 'project-codetour.png',
    scene: 'MACHINE LEARNING',
    link: 'https://github.com/JhonDoeTheUnkown/Pima-Indiana-Diabetes-Prediction',
  },
  {
    number: '03',
    title: 'PLATFORMER GAME LEARNING',
    subtitle: 'Unity 2D Platformer',
    description:
      'A responsive 2D platformer game built in Unity and C# as part of a game development learning journey, featuring precise movement, state-driven animations, and structured gameplay systems.',
    stack: ['Unity', 'C#', 'Game Development'],
    image: 'project-and-chat.png',
    scene: 'UNITY GAMEPLAY',
    link: 'https://github.com/JhonDoeTheUnkown/PlatformerGameLearning',
  },
  {
    number: '04',
    title: 'LEARNING UNITY',
    subtitle: 'Unity Learning Journey',
    description:
      'A repository documenting a learning journey, development notes, and mini-projects while mastering Unity and C# game development fundamentals.',
    stack: ['Unity', 'C#', 'ShaderLab'],
    image: 'project-and-chat.png',
    scene: 'GAME DEV JOURNEY',
    link: 'https://github.com/JhonDoeTheUnkown/LearningUnity',
  },
  {
    number: '05',
    title: 'FLAPPY BIRD',
    subtitle: 'Classic Flappy Bird Clone',
    description:
      'A Flappy Bird-inspired 2D game developed in Unity with C#, built to practice classic game loops, physics, and UI implementation.',
    stack: ['Unity', 'C#', '2D Game'],
    image: 'project-codetour.png',
    scene: 'ARCADE GAME',
    link: 'https://github.com/JhonDoeTheUnkown/FlappyBird',
  },
]