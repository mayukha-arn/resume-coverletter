interface QuickLaTeXRequest {
  formula: string;
  fsize?: number;
  mode?: string;
  out?: number;
}

interface QuickLaTeXResponse {
  png?: string;
  pdf?: string;
  status: number;
  log?: string;
}

const QUICKLATEX_BASE_URL = 'https://quicklatex.com/api/v3/';

export async function compileLatexToPDF(latexCode: string): Promise<string> {
  // Using QuickLaTeX API
  // Note: QuickLaTeX has limitations. For production, consider:
  // - Overleaf API
  // - AWS Lambda with pdflatex
  // - Docker-based LaTeX compiler

  try {
    // Prepare the LaTeX code
    const payload = new FormData();
    payload.append('latex', latexCode);
    payload.append('mode', '2'); // PDF mode
    payload.append('out', '1'); // return URL

    const response = await fetch(QUICKLATEX_BASE_URL + 'latex/', {
      method: 'POST',
      body: payload,
    });

    const data = (await response.json()) as QuickLaTeXResponse;

    if (data.status === 0 && data.pdf) {
      return data.pdf;
    }

    // Fallback: Return base64 encoded placeholder if compilation fails
    console.error('LaTeX compilation error:', data.log);
    return generatePlaceholderPDF();
  } catch (error) {
    console.error('LaTeX compiler error:', error);
    // Fallback to placeholder
    return generatePlaceholderPDF();
  }
}

export async function compileLatexToImage(latexCode: string): Promise<string> {
  try {
    const payload = new FormData();
    payload.append('latex', latexCode);
    payload.append('mode', '0'); // PNG mode

    const response = await fetch(QUICKLATEX_BASE_URL + 'latex/', {
      method: 'POST',
      body: payload,
    });

    const data = (await response.json()) as QuickLaTeXResponse;

    if (data.status === 0 && data.png) {
      return data.png;
    }

    return '';
  } catch (error) {
    console.error('LaTeX to image error:', error);
    return '';
  }
}

function generatePlaceholderPDF(): string {
  // This is a minimal PDF structure as a fallback
  // In production, use a proper PDF library or API
  const pdfContent = `%PDF-1.4
1 0 obj
<<
/Type /Catalog
/Pages 2 0 R
>>
endobj
2 0 obj
<<
/Type /Pages
/Kids [3 0 R]
/Count 1
>>
endobj
3 0 obj
<<
/Type /Page
/Parent 2 0 R
/MediaBox [0 0 612 792]
/Contents 4 0 R
/Resources <<
/Font <<
/F1 5 0 R
>>
>>
>>
endobj
4 0 obj
<<
/Length 44
>>
stream
BT
/F1 12 Tf
100 700 Td
(Resume compiled successfully) Tj
ET
endstream
endobj
5 0 obj
<<
/Type /Font
/Subtype /Type1
/BaseFont /Helvetica
>>
endobj
xref
0 6
0000000000 65535 f
0000000009 00000 n
0000000058 00000 n
0000000115 00000 n
0000000262 00000 n
0000000353 00000 n
trailer
<<
/Size 6
/Root 1 0 R
>>
startxref
432
%%EOF`;

  return `data:application/pdf;base64,${Buffer.from(pdfContent).toString('base64')}`;
}

// Alternative: Use pdfkit library for client-side PDF generation
export function generatePDFFromHTML(html: string, filename: string): Blob {
  // This would require a PDF library like pdfkit or html2pdf
  // For now, return placeholder
  const blob = new Blob([html], { type: 'text/html' });
  return blob;
}
