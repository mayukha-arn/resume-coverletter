'use client';

import { useAppStore } from '@/lib/store';
import { ResumeTab } from './ResumeTab';
import { CoverLetterTab } from './CoverLetterTab';

export function OutputPanel() {
  const { generatedContent, activeTab, setActiveTab } = useAppStore();

  if (!generatedContent) {
    return (
      <div className="card-primary h-full flex items-center justify-center">
        <div className="text-center">
          <p className="text-text-secondary text-lg">
            Generate a resume or cover letter to see output here
          </p>
          <p className="text-text-secondary/50 text-sm mt-2">
            Fill in the job description and click "Generate Application"
          </p>
        </div>
      </div>
    );
  }

  const showResume = generatedContent.resume;
  const showCoverLetter = generatedContent.coverLetter;

  return (
    <div className="card-primary h-full flex flex-col">
      {/* Tab Navigation */}
      <div className="flex gap-2 border-b border-dark-tertiary mb-4 pb-3">
        {showResume && (
          <button
            onClick={() => setActiveTab('resume')}
            className={`px-4 py-2 font-semibold transition-all ${
              activeTab === 'resume'
                ? 'text-accent-cyan border-b-2 border-accent-cyan'
                : 'text-text-secondary hover:text-accent-cyan'
            }`}
          >
            Resume
          </button>
        )}
        {showCoverLetter && (
          <button
            onClick={() => setActiveTab('coverLetter')}
            className={`px-4 py-2 font-semibold transition-all ${
              activeTab === 'coverLetter'
                ? 'text-accent-cyan border-b-2 border-accent-cyan'
                : 'text-text-secondary hover:text-accent-cyan'
            }`}
          >
            Cover Letter
          </button>
        )}
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-hidden">
        {activeTab === 'resume' && showResume && <ResumeTab resume={showResume} />}
        {activeTab === 'coverLetter' && showCoverLetter && (
          <CoverLetterTab coverLetter={showCoverLetter} />
        )}
      </div>
    </div>
  );
}
