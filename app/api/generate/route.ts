import { NextRequest, NextResponse } from 'next/server';
import {
  analyzeJobDescription,
  generateLaTeXResume,
  generateCoverLetter,
} from '@/lib/claude';
import { getUserContext } from '@/lib/user-context';
import { compileLatexToPDF } from '@/lib/latex-compiler';
import { GenerateRequestPayload, GeneratedContent } from '@/lib/types';

export async function POST(request: NextRequest) {
  try {
    const payload: GenerateRequestPayload = await request.json();

    const { jobDescription, outputType, additionalContext } = payload;

    if (!jobDescription || jobDescription.trim().length === 0) {
      return NextResponse.json(
        { error: 'Job description is required' },
        { status: 400 }
      );
    }

    // Analyze the job description
    const analysis = await analyzeJobDescription(jobDescription);

    // Get user context
    const userContext = getUserContext();

    const response: GeneratedContent = {
      analysis,
    };

    // Generate resume if requested
    if (outputType === 'resume' || outputType === 'both') {
      const latexCode = await generateLaTeXResume(
        userContext,
        jobDescription,
        analysis,
        additionalContext
      );

      // Compile to PDF
      let pdfUrl: string | undefined;
      try {
        pdfUrl = await compileLatexToPDF(latexCode);
      } catch (err) {
        console.error('PDF compilation error:', err);
        // Continue without PDF if compilation fails
      }

      response.resume = {
        latex: latexCode,
        pdfUrl,
      };
    }

    // Generate cover letter if requested
    if (outputType === 'coverLetter' || outputType === 'both') {
      const coverLetter = await generateCoverLetter(
        userContext,
        jobDescription,
        analysis,
        additionalContext
      );

      response.coverLetter = {
        html: coverLetter.html,
        text: coverLetter.text,
        pdfUrl: undefined, // Could add PDF generation for cover letter
      };
    }

    return NextResponse.json(response);
  } catch (error) {
    console.error('Generation error:', error);
    return NextResponse.json(
      { error: 'Failed to generate content' },
      { status: 500 }
    );
  }
}
