'use client';

export function Header() {
  return (
    <header className="bg-dark-secondary/50 border-b border-dark-tertiary backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold glowing-text">Auto-Apply ATS Optimizer</h1>
            <p className="text-text-secondary text-sm mt-1">
              Generate ATS-optimized resumes and cover letters in seconds
            </p>
          </div>
          <div className="text-right">
            <p className="text-accent-cyan font-semibold text-sm">
              Powered by Claude AI
            </p>
            <p className="text-text-secondary/50 text-xs mt-1">
              For internal use
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
