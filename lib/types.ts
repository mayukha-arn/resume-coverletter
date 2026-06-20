export interface UserContext {
  personalInfo: {
    name: string;
    email: string;
    phone: string;
    location: string;
    github?: string;
    linkedin?: string;
    website?: string;
  };
  summary: string;
  skills: {
    category: string;
    items: string[];
  }[];
  experience: {
    company: string;
    position: string;
    startDate: string;
    endDate: string;
    description: string[];
    highlights?: string[];
  }[];
  education: {
    institution: string;
    degree: string;
    field: string;
    graduationDate: string;
    gpa?: string;
    highlights?: string[];
  }[];
  projects?: {
    name: string;
    description: string;
    technologies: string[];
    link?: string;
    highlights?: string[];
  }[];
  certifications?: {
    name: string;
    issuer: string;
    date: string;
    credentialUrl?: string;
  }[];
  achievements?: {
    title: string;
    description: string;
    date?: string;
  }[];
}

export interface GenerateRequestPayload {
  jobDescription: string;
  outputType: 'resume' | 'coverLetter' | 'both';
  additionalContext: string;
}

export interface ATSAnalysis {
  keywords: string[];
  skills: string[];
  experience_level: string;
  key_requirements: string[];
}

export interface GeneratedContent {
  resume?: {
    latex: string;
    pdfUrl?: string;
  };
  coverLetter?: {
    html: string;
    text: string;
    pdfUrl?: string;
  };
  analysis: ATSAnalysis;
}

export interface QuickLaTeXResponse {
  status: string;
  log: string;
  pdf?: string;
  png?: string;
}
