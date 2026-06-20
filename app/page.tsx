'use client';

import { useState } from 'react';
import { Header } from '@/components/Header';
import { InputPanel } from '@/components/InputPanel';
import { OutputPanel } from '@/components/OutputPanel';
import { useAppStore } from '@/lib/store';

export default function Home() {
  const { jobDescription, additionalContext, outputType, setIsGenerating, setGeneratedContent, setError } = useAppStore();
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async () => {
    if (!jobDescription.trim()) {
      setError('Please paste a job description');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jobDescription,
          outputType,
          additionalContext,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate content');
      }

      const data = await response.json();
      setGeneratedContent(data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred';
      setError(errorMessage);
      console.error('Generation error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-8">
        {/* Error Message */}
        {useAppStore((state) => state.error) && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm">
            {useAppStore((state) => state.error)}
          </div>
        )}

        {/* Main Layout: Two Column */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[calc(100vh-250px)]">
          {/* Left: Input Panel */}
          <InputPanel onGenerate={handleGenerate} isLoading={isLoading} />

          {/* Right: Output Panel */}
          <OutputPanel />
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-dark-tertiary py-4 text-center text-text-secondary/50 text-xs">
        <p>
          Auto-Apply ATS Optimizer • Powered by Claude AI • Built with Next.js
        </p>
      </footer>
    </div>
  );
}
