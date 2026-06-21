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
    console.log('📝 Received generation request');
    console.log('LLM Provider:', process.env.NEXT_PUBLIC_LLM_PROVIDER);
    console.log('API Key exists:', !!process.env.NEXT_PUBLIC_ANTHROPIC_API_KEY || !!process.env.NEXT_PUBLIC_GROQ_API_KEY || !!process.env.NEXT_PUBLIC_GEMINI_API_KEY || !!process.env.NEXT_PUBLIC_HF_API_KEY);

    const payload: GenerateRequestPayload = await request.json();

    const { jobDescription, outputType, additionalContext } = payload;

    if (!jobDescription || jobDescription.trim().length === 0) {
      return NextResponse.json(
        { error: 'Job description is required' },
        { status: 400 }
      );
    }

    console.log('📊 Analyzing job description...');
    // Analyze the job description
    const analysis = await analyzeJobDescription(jobDescription);
    console.log('✅ Analysis complete:', analysis);

    // Get user context
    const userContext = getUserContext();
    console.log('👤 User context loaded');

    const response: GeneratedContent = {
      analysis,
    };

    // Generate resume if requested
    if (outputType === 'resume' || outputType === 'both') {
      console.log('📄 Generating LaTeX resume...');
      const latexCode = await generateLaTeXResume(
        userContext,
        jobDescription,
        analysis,
        additionalContext
      );
      console.log('✅ Resume generated');

      // Compile to PDF
      let pdfUrl: string | undefined;
      try {
        console.log('🖨️ Compiling PDF...');
        pdfUrl = await compileLatexToPDF(latexCode);
        console.log('✅ PDF compiled');
      } catch (err) {
        console.error('⚠️ PDF compilation error:', err);
        // Continue without PDF if compilation fails
      }

      response.resume = {
        latex: latexCode,
        pdfUrl,
      };
    }

    // Generate cover letter if requested
    if (outputType === 'coverLetter' || outputType === 'both') {
      console.log('💌 Generating cover letter...');
      const coverLetter = await generateCoverLetter(
        userContext,
        jobDescription,
        analysis,
        additionalContext
      );
      console.log('✅ Cover letter generated');

      response.coverLetter = {
        html: coverLetter.html,
        text: coverLetter.text,
        pdfUrl: undefined,
      };
    }

    console.log('✨ Generation complete!');
    return NextResponse.json(response);
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error('❌ Generation error:', errorMessage);
    console.error('Full error:', error);
    return NextResponse.json(
      { error: `Failed to generate content: ${errorMessage}` },
      { status: 500 }
    );
  }
}
