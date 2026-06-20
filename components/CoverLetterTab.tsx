'use client';

import { useState } from 'react';

interface CoverLetterTabProps {
  coverLetter: {
    html: string;
    text: string;
    pdfUrl?: string;
  };
}

export function CoverLetterTab({ coverLetter }: CoverLetterTabProps) {
  const [editableText, setEditableText] = useState(coverLetter.text);
  const [copiedToClipboard, setCopiedToClipboard] = useState(false);

  const downloadAsText = () => {
    const element = document.createElement('a');
    const file = new Blob([editableText], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = 'cover-letter.txt';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const downloadAsHTML = () => {
    const htmlTemplate = `<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <style>
        body {
            font-family: Arial, sans-serif;
            max-width: 800px;
            margin: 40px auto;
            line-height: 1.6;
            color: #333;
        }
        p {
            margin-bottom: 1em;
        }
    </style>
</head>
<body>
${coverLetter.html}
</body>
</html>`;

    const element = document.createElement('a');
    const file = new Blob([htmlTemplate], { type: 'text/html' });
    element.href = URL.createObjectURL(file);
    element.download = 'cover-letter.html';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(editableText);
      setCopiedToClipboard(true);
      setTimeout(() => setCopiedToClipboard(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <div className="h-full flex flex-col gap-4">
      {/* Controls */}
      <div className="flex gap-2 flex-wrap">
        <button className="btn-primary text-sm" onClick={copyToClipboard}>
          {copiedToClipboard ? '✓ Copied!' : '📋 Copy Text'}
        </button>
        <button className="btn-secondary text-sm" onClick={downloadAsText}>
          📥 Download .txt
        </button>
        <button className="btn-secondary text-sm" onClick={downloadAsHTML}>
          📥 Download .html
        </button>
      </div>

      {/* Editable Text Area */}
      <div className="flex-1 overflow-auto neon-border rounded-lg p-4 bg-dark-tertiary">
        <textarea
          className="w-full h-full bg-transparent text-text-primary font-serif text-base resize-none focus:outline-none"
          value={editableText}
          onChange={(e) => setEditableText(e.target.value)}
          placeholder="Cover letter will appear here..."
        />
      </div>

      {/* Preview Mode Info */}
      <div className="text-xs text-text-secondary/50 px-2">
        Edit the cover letter directly in the text area above. All formatting and edits are preserved when downloading.
      </div>
    </div>
  );
}
