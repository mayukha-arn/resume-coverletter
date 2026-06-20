import { UserContext } from './types';

export const userContext: UserContext = {
  personalInfo: {
    name: 'Mayukha Ajeesh Ramsha Nath',
    email: 'ma2784@njit.edu',
    phone: '+1 (201) 555-0123', // placeholder
    location: 'New Jersey, USA',
    github: 'https://github.com/mayukha-arn',
    linkedin: 'https://linkedin.com/in/mayukha-ajeesh',
  },
  summary:
    'Full-stack developer with 3+ years of experience building scalable web applications. Passionate about React, Node.js, and cloud technologies. Strong foundation in computer science with proven ability to deliver high-quality solutions that impact users.',
  skills: [
    {
      category: 'Frontend',
      items: [
        'React',
        'Next.js',
        'TypeScript',
        'Tailwind CSS',
        'React Hooks',
        'State Management (Zustand, Redux)',
        'CSS-in-JS',
      ],
    },
    {
      category: 'Backend',
      items: [
        'Node.js',
        'Express',
        'REST APIs',
        'GraphQL',
        'Python',
        'PostgreSQL',
        'MongoDB',
        'Firebase',
      ],
    },
    {
      category: 'DevOps & Tools',
      items: [
        'Git',
        'GitHub Actions',
        'Docker',
        'AWS',
        'Vercel',
        'CI/CD Pipelines',
        'Linux',
      ],
    },
    {
      category: 'Soft Skills',
      items: [
        'Problem Solving',
        'Communication',
        'Team Collaboration',
        'Project Management',
        'Agile Methodology',
      ],
    },
  ],
  experience: [
    {
      company: 'Tech Company XYZ',
      position: 'Senior Full-Stack Developer',
      startDate: 'Jan 2023',
      endDate: 'Present',
      description: [
        'Led development of 5+ production applications serving 10,000+ users',
        'Architected scalable microservices using Node.js and Docker, reducing latency by 40%',
        'Mentored 3 junior developers, improving team productivity by 25%',
      ],
      highlights: ['Led 5+ production apps', 'Mentored 3 developers', 'Reduced latency 40%'],
    },
    {
      company: 'StartUp ABC',
      position: 'Full-Stack Developer',
      startDate: 'Jun 2021',
      endDate: 'Dec 2022',
      description: [
        'Built customer-facing React applications with 95%+ uptime',
        'Designed and implemented REST APIs handling 1M+ requests/month',
        'Optimized database queries, improving page load time by 50%',
      ],
      highlights: ['95%+ uptime', '1M+ requests/month', '50% faster queries'],
    },
    {
      company: 'Freelance',
      position: 'Web Developer',
      startDate: 'Jan 2020',
      endDate: 'May 2021',
      description: [
        'Developed 8 custom websites for small businesses and startups',
        'Maintained 98% client satisfaction rating with timely delivery',
        'Implemented SEO best practices, improving client traffic by average 60%',
      ],
      highlights: ['8 custom websites', '98% satisfaction', '60% traffic increase'],
    },
  ],
  education: [
    {
      institution: 'New Jersey Institute of Technology (NJIT)',
      degree: 'Bachelor of Science',
      field: 'Computer Science',
      graduationDate: 'May 2024',
      gpa: '3.8/4.0',
      highlights: ['Dean\'s List', 'Scholarship recipient', 'Capstone: Full-stack SaaS app'],
    },
  ],
  projects: [
    {
      name: 'Restaurant Management App',
      description:
        'Full-stack SaaS platform for restaurant operations with real-time inventory tracking',
      technologies: ['React', 'Next.js', 'PostgreSQL', 'Node.js', 'Tailwind CSS'],
      link: 'https://github.com/mayukha-arn/restaurant',
      highlights: ['1000+ lines of code', 'Real-time updates', 'User authentication'],
    },
    {
      name: 'AI-Powered Resume Optimizer',
      description:
        'Tool using Claude API to generate ATS-optimized resumes and cover letters from job descriptions',
      technologies: ['Next.js', 'React', 'Claude API', 'TypeScript', 'Tailwind'],
      link: 'https://github.com/mayukha-arn/resume-coverletter',
      highlights: ['NLP integration', 'PDF generation', 'Real-time preview'],
    },
    {
      name: 'E-commerce Analytics Dashboard',
      description:
        'Real-time analytics dashboard for monitoring sales, inventory, and customer metrics',
      technologies: ['React', 'D3.js', 'Firebase', 'Recharts'],
      highlights: ['Real-time data', 'Custom charts', '100K+ data points'],
    },
  ],
  achievements: [
    {
      title: 'Dean\'s List Recognition',
      description: 'Maintained 3.8+ GPA for 4 consecutive semesters',
      date: '2023-2024',
    },
    {
      title: 'Research Assistant Award',
      description: 'Selected for RA position based on academic excellence and technical skills',
      date: '2024',
    },
    {
      title: 'Hackathon Winner',
      description: 'Won 1st place at TechCrunch Disrupt for innovative AI application',
      date: '2023',
    },
  ],
};

export function getUserContext(): UserContext {
  return userContext;
}
