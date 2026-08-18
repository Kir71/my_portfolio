import foodOrderImage from '@/img/foodorder.png';
import corporateImg from '@/img/corporate.png';
import mobileapp from '@/img/mobileapp.png';

export type Project = {
  id: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  image: string;
  link: string;
  featured?: boolean;
};

export type Skill = {
  name: string;
  level: number;
  category: string;
};

export type Experience = {
  role: string;
  company: string;
  period: string;
  location: string;
  description: string;
  achievements: string[];
};

export type Service = {
  title: string;
  description: string;
  icon: string;
};

export const profile = {
  name: 'Muhammad Syakir Bin Hazli',
  title: 'Software Engineer',
  tagline: 'I design and build digital products that feel effortless to use.',
  email: 'syakirhazli13@gmail.com',
  location: 'Kedah & Penang',
  available: true,
  bio: 'I am a multidisciplinary designer and engineer with over 2 years of experience turning complex problems into clean, intuitive interfaces. I work at the intersection of design systems, figma and frontend engineering.',
  social: [
    { label: 'GitHub', url: 'https://github.com/Kir71?tab=repositories' },
    //{ label: 'Dribbble', url: 'https://dribbble.com' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/muhammad-syakir-hazli-217768256/' },
  ],
  stats: [
     { label: 'Years experience', value: '2' },
    // { label: 'Projects shipped', value: '60+' },
    // { label: 'Happy clients', value: '40+' },
    //{ label: 'Awards won', value: '5' },
  ],
};

export const skills: Skill[] = [
  { name: 'UI / UX Design', level: 95, category: 'Design' },
  { name: 'Design Systems', level: 90, category: 'Design' },
  //{ name: 'Prototyping', level: 88, category: 'Design' },
  { name: 'Motion Design', level: 82, category: 'Design' },
  { name: 'React', level: 92, category: 'Engineering' },
  { name: 'TypeScript', level: 96, category: 'Engineering' },
  { name: 'Tailwind CSS', level: 95, category: 'Engineering' },
  { name: 'Figma', level: 96, category: 'Tools' },
  { name: 'Canva', level: 96, category: 'Tools' },
];

export const projects: Project[] = [
  {
    id: 'p1',
    title: 'HR Systems Web',
    category: 'Web App',
    description: 'A HR systesm that i maintain and revamp for JURUNILAI in my time working for AI x Insights.',
    tags: ['React', 'Typescipt', 'PostgreSQL', 'Figma'],
    image: 'https://images.pexels.com/photos/7376/startup-photos.jpg?auto=compress&cs=tinysrgb&w=1200',
    link: 'https://github.com/Kir71/FEhrisAIX',
    featured: true,
  },
  {
    id: 'p2',
    title: 'HR Systems Mobile App',
    category: 'Mobile App',
    description: 'A mobile app that follows all the requirements from web applications. I designed and build it from scratch by my own.',
    tags: ['React Native', 'Figma', 'Motion'],
    image: mobileapp,
    link: 'https://github.com/Kir71/SuperAppMobile',
    featured: true,
  },
  {
    id: 'p3',
    title: 'Food Webpage & Ordering Systems',
    category: 'E-commerce',
    description: 'This is my own code that i create for food websites and ordering systems.This is the frontend.',
    tags: ['Next.js', 'Typescipt', 'Tailwind'],
    image: foodOrderImage,
    link: 'https://github.com/Kir71/FEFoodOrderingSystems',
  },
  {
    id: 'p4',
    title: 'Official Corporate Website',
    category: 'Corporate Site',
    description: 'A Jurunilai corporate website, displaying about jurunilai details.',
    tags: ['CSS', 'JavaScript'],
    image: corporateImg,
    link: 'https://github.com/Kir71/CorporateWebsite',
  },
 
  // {
  //   id: 'p6',
  //   title: 'Orbit Docs',
  //   category: 'Developer Tool',
  //   description: 'A documentation platform with live code playgrounds, version diffing, and AI-assisted search across docs.',
  //   tags: ['React', 'MDX', 'Edge Functions'],
  //   image: 'https://images.pexels.com/photos/1181271/pexels-photo-1181271.jpeg?auto=compress&cs=tinysrgb&w=1200',
  //   link: '#',
  // },
];

export const experience: Experience[] = [
  {
    role: 'Software Engineer',
    company: 'AI X Insights Sdn. Bhd.',
    period: 'Nov 2025 — July 2026',
    location: 'Cyberjaya, Selangor',
    description: 'Hybrid design-engineering role bridging the gap between Figma and production code.Mostly code for mobile App.',
    achievements: [
      'Create a mobile app using React Native',
      'Maintaining webpage and revamp webpage (HR systems)',
      'Hosting on Vercel and for mobile app on google playstore and apple app store',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'Servo Security Sdn. Bhd.',
    period: 'Sept 2024 — Oct 2025',
    location: 'Petaling Jaya, Selangor',
    description: 'Leading design for the analytics platform end-to-end, from research to shipped features.',
    achievements: [
      'Manage Building Management Systems (BMS) using SIEMENS product including alarm trigger and CCTVs',
      'Created Extended pages for UM BMS systems using React.',
    ],
  },
  
  // {
  //   role: 'UI Designer',
  //   company: 'Atlas Studio',
  //   period: '2016 — 2019',
  //   location: 'Porto',
  //   description: 'Crafted marketing sites and e-commerce experiences for a range of D2C brands.',
  //   achievements: [
  //     'Delivered 20+ client projects with a 100% on-time launch rate',
  //     'Won a CSS Design Award for the Verdant sustainability site',
  //     'Introduced a reusable component library that cut project setup time in half',
  //   ],
  // },
];

export const services: Service[] = [
  {
    title: 'Product Design',
    description: 'End-to-end design — from research and wireframes to polished, production-ready interfaces.',
    icon: 'PenTool',
  },
  {
    title: 'Design Systems',
    description: 'Scalable, token-driven component libraries that keep product teams fast and consistent.',
    icon: 'LayoutGrid',
  },
  {
    title: 'Frontend Engineering',
    description: 'Pixel-faithful, accessible React builds with motion and performance baked in.',
    icon: 'Code2',
  },
  
];
