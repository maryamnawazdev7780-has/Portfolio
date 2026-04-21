import { 
  Code2, 
  Database, 
  Globe, 
  Layers, 
  Layout, 
  Smartphone, 
  Terminal, 
  Cpu 
} from 'lucide-react';

export const skills = [
  { name: 'React / Next.js', icon: Layout, color: 'text-blue-500' },
  { name: 'TypeScript', icon: Code2, color: 'text-blue-600' },
  { name: 'Node.js', icon: Terminal, color: 'text-green-500' },
  { name: 'Tailwind CSS', icon: Globe, color: 'text-cyan-400' },
  { name: 'PostgreSQL', icon: Database, color: 'text-indigo-500' },
  { name: 'Mobile Dev', icon: Smartphone, color: 'text-purple-500' },
  { name: 'System Design', icon: Layers, color: 'text-orange-500' },
  { name: 'Cloud Ops', icon: Cpu, color: 'text-red-500' },
];

export const projects = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description: 'A full-featured online store with real-time inventory and secure payments.',
    image: 'https://picsum.photos/seed/shop/800/600',
    tags: ['React', 'Node.js', 'Stripe'],
    liveUrl: '#',
    codeUrl: '#',
  },
  {
    id: 2,
    title: 'AI Content Generator',
    description: 'Leveraging LLMs to generate high-quality marketing copy and blog posts.',
    image: 'https://picsum.photos/seed/ai/800/600',
    tags: ['Next.js', 'OpenAI', 'Tailwind'],
    liveUrl: '#',
    codeUrl: '#',
  },
  {
    id: 3,
    title: 'Task Management App',
    description: 'Collaborative tool for teams to manage projects and track time efficiently.',
    image: 'https://picsum.photos/seed/task/800/600',
    tags: ['TypeScript', 'Firebase', 'Motion'],
    liveUrl: '#',
    codeUrl: '#',
  },
];

export const languages = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'ur', name: 'اردو', flag: '🇵🇰' },
  { code: 'ar', name: 'العربية', flag: '🇸🇦' },
  { code: 'zh', name: '中文', flag: '🇨🇳' },
  { code: 'ko', name: '한국어', flag: '🇰🇷' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'tr', name: 'Türkçe', flag: '🇹🇷' },
  { code: 'hi', name: 'हिन्दी', flag: '🇮🇳' },
];
