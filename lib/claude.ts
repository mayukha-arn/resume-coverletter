import Anthropic from '@anthropic-ai/sdk';
import { UserContext, ATSAnalysis } from './types';

const client = new Anthropic({
  apiKey: process.env.NEXT_PUBLIC_ANTHROPIC_API_KEY,
});

export async function analyzeJobDescription(jd: string): Promise<ATSAnalysis> {
  const message = await client.messages.create({
    model: 'claude-opus-4-1',
    max_tokens: 1024,
    messages: [
      {
        role: 'user',
        content: `Analyze this job description and extract key information in JSON format:

Job Description:
${jd}

Return a JSON object with:
- keywords: array of important technical keywords (max 15)
- skills: array of required skills extracted from JD (max 10)
- experience_level: junior/mid/senior based on requirements
- key_requirements: array of 3-5 most critical requirements

Return ONLY valid JSON, no markdown or extra text.`,
      },
    ],
  });

  const responseText =
    message.content[0].type === 'text' ? message.content[0].text : '{}';
  return JSON.parse(responseText);
}

export async function generateLaTeXResume(
  userContext: UserContext,
  jd: string,
  atsAnalysis: ATSAnalysis,
  additionalContext: string,
): Promise<string> {
  const prompt = `You are an expert resume writer specializing in ATS optimization. Generate a professional resume in LaTeX format.

User Profile:
Name: ${userContext.personalInfo.name}
Email: ${userContext.personalInfo.email}
Phone: ${userContext.personalInfo.phone}
Location: ${userContext.personalInfo.location}
GitHub: ${userContext.personalInfo.github || 'N/A'}
LinkedIn: ${userContext.personalInfo.linkedin || 'N/A'}

Summary: ${userContext.summary}

Skills:
${userContext.skills.map((cat) => `${cat.category}: ${cat.items.join(', ')}`).join('\n')}

Experience:
${userContext.experience
  .map(
    (exp) => `
Company: ${exp.company}
Position: ${exp.position}
Duration: ${exp.startDate} - ${exp.endDate}
Description: ${exp.description.join(' ')}
`,
  )
  .join('\n')}

Education:
${userContext.education
  .map(
    (edu) => `
Institution: ${edu.institution}
Degree: ${edu.degree} in ${edu.field}
Graduation: ${edu.graduationDate}
${edu.gpa ? `GPA: ${edu.gpa}` : ''}
${edu.highlights ? `Highlights: ${edu.highlights.join(', ')}` : ''}
`,
  )
  .join('\n')}

Projects:
${userContext.projects
  ?.map(
    (proj) => `
Name: ${proj.name}
Description: ${proj.description}
Technologies: ${proj.technologies.join(', ')}
${proj.highlights ? `Highlights: ${proj.highlights.join(', ')}` : ''}
`,
  )
  .join('\n') || 'N/A'}

Target Job Description:
${jd}

Key Skills to Emphasize: ${atsAnalysis.keywords.join(', ')}
Additional Context: ${additionalContext}

Generate a professional, ATS-optimized resume in LaTeX format.
- Naturally incorporate the job description keywords without keyword stuffing
- Tailor the experience descriptions to match the job requirements
- Use action verbs and quantifiable metrics
- Format using classic resume LaTeX template structure
- Include all sections: Contact, Summary, Skills, Experience, Education, Projects
- Make it compelling but professional
- Output ONLY valid LaTeX code, wrapped in \documentclass{article} to \end{document}
- Use standard packages (geometry, hyperref, fontawesome5, xcolor, array, multirow)
`;

  const message = await client.messages.create({
    model: 'claude-opus-4-1',
    max_tokens: 3000,
    messages: [
      {
        role: 'user',
        content: prompt,
      },
    ],
  });

  return message.content[0].type === 'text' ? message.content[0].text : '';
}

export async function generateCoverLetter(
  userContext: UserContext,
  jd: string,
  atsAnalysis: ATSAnalysis,
  additionalContext: string,
): Promise<{ html: string; text: string }> {
  const prompt = `You are an expert cover letter writer. Generate a compelling, professional cover letter.

User Profile:
Name: ${userContext.personalInfo.name}
Email: ${userContext.personalInfo.email}
Phone: ${userContext.personalInfo.phone}
Location: ${userContext.personalInfo.location}

Summary: ${userContext.summary}

Experience:
${userContext.experience
  .slice(0, 2)
  .map((exp) => `${exp.position} at ${exp.company}: ${exp.description.join(' ')}`)
  .join('\n')}

Key Skills: ${userContext.skills.flatMap((s) => s.items).join(', ')}

Target Job Description:
${jd}

Key Requirements from Job: ${atsAnalysis.key_requirements.join(', ')}
Additional Context: ${additionalContext}

Write a compelling cover letter that:
1. Opens with a strong hook related to the company/role
2. Demonstrates alignment with key job requirements
3. Highlights relevant experience and achievements
4. Shows enthusiasm for the role
5. Includes a strong closing call-to-action
6. Professional tone, 3-4 paragraphs
7. Does NOT start with 'Dear Hiring Manager' (output starts directly with the opening)

Return a JSON object with:
{
  "text": "plain text version of cover letter",
  "html": "HTML formatted version with <p> tags for paragraphs"
}

Return ONLY valid JSON.`;

  const message = await client.messages.create({
    model: 'claude-opus-4-1',
    max_tokens: 2000,
    messages: [
      {
        role: 'user',
        content: prompt,
      },
    ],
  });

  const responseText =
    message.content[0].type === 'text' ? message.content[0].text : '{"text":"","html":""}';
  return JSON.parse(responseText);
}
