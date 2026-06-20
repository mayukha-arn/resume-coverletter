'use client';

import { useState } from 'react';
import SyntaxHighlighter from 'react-syntax-highlighter';
import { atomOneDark } from 'react-syntax-highlighter/dist/esm/styles/hljs';

interface ResumeTabProps {
  resume: {
    latex: string;
    pdfUrl?: string;
  };
}

export function ResumeTab({ resume }: ResumeTabProps) {
  const [showPDF, setShowPDF] = useState(false);
  const [copiedToClipboard, setCopiedToClipboard] = useState(false);

  const downloadPDF = () => {
    if (resume.pdfUrl) {
      const link = document.createElement('a');
      link.href = resume.pdfUrl;
      link.download = 'resume.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(resume.latex);
      setCopiedToClipboard(true);
      setTimeout(() => setCopiedToClipboard(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <div className="h-full flex flex-col gap-4">
      {/* Controls */}
      <div className="flex gap-2">
        <button className="btn-primary text-sm" onClick={copyToClipboard}>
          {copiedToClipboard ? '✓ Copied!' : '📋 Copy LaTeX'}
        </button>
        {resume.pdfUrl && (
          <>
            <button className="btn-secondary text-sm" onClick={downloadPDF}>
              📥 Download PDF
            </button>
            <button
              className="btn-secondary text-sm"
              onClick={() => setShowPDF(!showPDF)}
            >
              {showPDF ? '👁️ Hide PDF' : '👁️ Show PDF'}
            </button>
          </>
        )}
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-hidden flex gap-4">
        {/* LaTeX Editor */}
        <div className={`overflow-auto ${showPDF ? 'w-1/2' : 'w-full'} neon-border rounded-lg`}>
          <SyntaxHighlighter
            language="latex"
            style={atomOneDark}
            customStyle={{
              margin: 0,
              borderRadius: '0.5rem',
              height: '100%',
            }}
            wrapLines
          >
            {resume.latex}
          </SyntaxHighlighter>
        </div>

        {/* PDF Preview */}
        {showPDF && resume.pdfUrl && (
          <div className="w-1/2 overflow-auto neon-border rounded-lg">
            <iframe
              src={resume.pdfUrl}
              className="w-full h-full"
              title="Resume PDF Preview"
            />
          </div>
        )}
      </div>
    </div>
  );
}
