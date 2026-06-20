import { create } from 'zustand';
import { GeneratedContent, ATSAnalysis } from './types';

interface AppState {
  // Input state
  jobDescription: string;
  additionalContext: string;
  outputType: 'resume' | 'coverLetter' | 'both';
  setJobDescription: (jd: string) => void;
  setAdditionalContext: (ctx: string) => void;
  setOutputType: (type: 'resume' | 'coverLetter' | 'both') => void;

  // Generation state
  isGenerating: boolean;
  setIsGenerating: (isGenerating: boolean) => void;
  generatedContent: GeneratedContent | null;
  setGeneratedContent: (content: GeneratedContent | null) => void;

  // UI state
  activeTab: 'resume' | 'coverLetter';
  setActiveTab: (tab: 'resume' | 'coverLetter') => void;
  error: string | null;
  setError: (error: string | null) => void;

  // Reset
  reset: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  jobDescription: '',
  additionalContext: '',
  outputType: 'both',
  setJobDescription: (jd: string) => set({ jobDescription: jd }),
  setAdditionalContext: (ctx: string) => set({ additionalContext: ctx }),
  setOutputType: (type: 'resume' | 'coverLetter' | 'both') => set({ outputType: type }),

  isGenerating: false,
  setIsGenerating: (isGenerating: boolean) => set({ isGenerating }),
  generatedContent: null,
  setGeneratedContent: (content: GeneratedContent | null) => set({ generatedContent: content }),

  activeTab: 'resume',
  setActiveTab: (tab: 'resume' | 'coverLetter') => set({ activeTab: tab }),
  error: null,
  setError: (error: string | null) => set({ error }),

  reset: () =>
    set({
      jobDescription: '',
      additionalContext: '',
      outputType: 'both',
      isGenerating: false,
      generatedContent: null,
      activeTab: 'resume',
      error: null,
    }),
}));
