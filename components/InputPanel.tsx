'use client';

import { useAppStore } from '@/lib/store';

interface InputPanelProps {
  onGenerate: () => Promise<void>;
  isLoading: boolean;
}

export function InputPanel({ onGenerate, isLoading }: InputPanelProps) {
  const {
    jobDescription,
    additionalContext,
    outputType,
    setJobDescription,
    setAdditionalContext,
    setOutputType,
  } = useAppStore();

  return (
    <div className="card-primary h-full flex flex-col">
      <h2 className="text-xl font-bold mb-4 glowing-text">Input</h2>

      <div className="flex-1 flex flex-col gap-4">
        {/* Job Description */}
        <div className="flex-1 flex flex-col">
          <label className="text-sm font-semibold text-accent-cyan mb-2">
            Job Description
          </label>
          <textarea
            className="textarea-primary flex-1"
            placeholder="Paste the complete job description here..."
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
          />
        </div>

        {/* Output Type Selection */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-accent-cyan">
            Generate
          </label>
          <div className="flex gap-3">
            {(['resume', 'coverLetter', 'both'] as const).map((type) => (
              <label key={type} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="outputType"
                  value={type}
                  checked={outputType === type}
                  onChange={() => setOutputType(type)}
                  className="w-4 h-4 accent-accent-cyan"
                />
                <span className="text-sm capitalize">
                  {type === 'coverLetter' ? 'Cover Letter' : type === 'both' ? 'Both' : 'Resume'}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Additional Context */}
        <div className="flex-1 flex flex-col">
          <label className="text-sm font-semibold text-accent-cyan mb-2">
            Additional Context (Optional)
          </label>
          <textarea
            className="textarea-primary flex-1"
            placeholder="Any additional information or priorities for this application (e.g., 'Emphasize React Native experience')..."
            value={additionalContext}
            onChange={(e) => setAdditionalContext(e.target.value)}
          />
        </div>

        {/* Generate Button */}
        <button
          className="btn-primary w-full py-3 text-lg font-bold disabled:opacity-50 disabled:cursor-not-allowed"
          onClick={onGenerate}
          disabled={!jobDescription.trim() || isLoading}
        >
          {isLoading ? 'Generating...' : '✨ Generate Application'}
        </button>
      </div>
    </div>
  );
}
