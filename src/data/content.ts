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
    title: 'NEURAL NPC',
    subtitle: 'Simple AI NPC Behavior',
    description:
      'A simple game AI prototype where NPCs detect the player and react with different behaviors such as idle, patrol, chase, and attack.',
    stack: ['Unity', 'C#', 'AI'],
    image: 'project-neural-npc.png',
    scene: 'AI SYSTEM',
  },

  {
    number: '02',
    title: 'PIXEL RUNNER',
    subtitle: '2D Endless Runner',
    description:
      'A small 2D game prototype where the player avoids obstacles, collects points, and survives as long as possible while the game gradually becomes faster.',
    stack: ['Unity', 'C#', '2D Game'],
    image: 'project-pixel-runner.png',
    scene: 'GAME SYSTEM',
  },

  {
    number: '03',
    title: 'AI COMPANION',
    subtitle: 'Interactive AI Character',
    description:
      'A simple AI companion prototype that allows players to interact with a virtual character through contextual conversations and basic personality responses.',
    stack: ['Python', 'LLM', 'FastAPI'],
    image: 'project-ai-companion.png',
    scene: 'AI × GAMEPLAY',
  },

  {
    number: '04',
    title: 'DUNGEON ESCAPE',
    subtitle: 'Simple Dungeon Game',
    description:
      'A lightweight dungeon game where the player explores rooms, avoids enemies, collects items, and finds the exit.',
    stack: ['Unity', 'C#', 'Game Development'],
    image: 'project-dungeon-escape.png',
    scene: 'GAME SYSTEM',
  },

  {
    number: '05',
    title: 'VISION BOT',
    subtitle: 'AI Object Detection',
    description:
      'A small computer vision experiment that detects objects from a camera feed and displays their names and confidence scores in real time.',
    stack: ['Python', 'OpenCV', 'YOLO'],
    image: 'project-vision-bot.png',
    scene: 'COMPUTER VISION',
  },
]
