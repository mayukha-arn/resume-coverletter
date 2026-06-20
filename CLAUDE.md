# Auto-Apply ATS Optimizer - Architecture & Development Guide

## Project Overview

**Purpose**: Internal tool to generate ATS-optimized resumes and cover letters using Claude AI, tailored to specific job descriptions.

**Tech Stack**: Next.js 14 + React + TypeScript + Tailwind CSS + Claude API

---

## Architecture

### Core Components

```
┌─────────────────────────────────────────────┐
│  Next.js App (React Frontend + API Routes)  │
├─────────────────────────────────────────────┤
│ ┌──────────────┐         ┌─────────────────┤
│ │ React UI     │◄────────┤ Zustand Store   │
│ │ (Components) │         └─────────────────┤
│ └──────────────┘                           │
│        ▲                                    │
│        │                                    │
│ ┌──────┴──────────────────────────────┐   │
│ │       API Routes (/api/*)           │   │
│ │  - /api/analyze  (JD analysis)      │   │
│ │  - /api/generate (Content gen)      │   │
│ └──────┬──────────────────────────────┘   │
│        │                                    │
│        ▼                                    │
│ ┌──────────────────────────────────────┐   │
│ │  Claude API Integration              │   │
│ │  - Prompt engineering                │   │
│ │  - Response parsing                  │   │
│ └──────────────────────────────────────┘   │
│                                             │
│ ┌──────────────────────────────────────┐   │
│ │  LaTeX Compilation (QuickLaTeX API)  │   │
│ │  - LaTeX → PDF conversion            │   │
│ └──────────────────────────────────────┘   │
└─────────────────────────────────────────────┘
```

### Data Flow

```
User Input (JD + Context)
        ▼
[API] /api/analyze
        │
        ├─► Claude: Extract keywords, skills, requirements
        │
        ▼
ATSAnalysis { keywords, skills, experience_level }
        ▼
[API] /api/generate
        │
        ├─► Claude: Generate LaTeX Resume
        │   └─► QuickLaTeX: Compile to PDF
        │
        ├─► Claude: Generate Cover Letter
        │
        ▼
GeneratedContent { resume, coverLetter, analysis }
        ▼
React Component Display
        │
        ├─► Resume Tab: LaTeX + PDF Preview
        ├─► Cover Letter Tab: Editable Text
        │
        ▼
User Downloads Files
```

---

## File Structure & Responsibilities

### Frontend Components

```
components/
├── Header.tsx              # App header with title & branding
├── InputPanel.tsx          # Left side: Job description input
│                           # - Textarea for JD
│                           # - Output type selector
│                           # - Additional context input
│                           # - Generate button
├── OutputPanel.tsx         # Right side: Tab switcher
│                           # - Resume tab
│                           # - Cover letter tab
├── ResumeTab.tsx          # Resume display & editor
│                           # - LaTeX code viewer
│                           # - PDF preview
│                           # - Copy/Download controls
└── CoverLetterTab.tsx     # Cover letter editor
                           # - Editable textarea
                           # - Text/HTML download
```

### Library Functions

```
lib/
├── types.ts               # TypeScript interfaces
│                          # - UserContext: personal data structure
│                          # - GenerateRequestPayload: API request
│                          # - GeneratedContent: API response
│                          # - ATSAnalysis: JD extraction results
│
├── user-context.ts        # ⭐ USER DATA (CUSTOMIZE THIS)
│                          # - Name, email, phone, location
│                          # - Professional summary
│                          # - Skills (categorized)
│                          # - Work experience (with metrics)
│                          # - Education
│                          # - Projects
│                          # - Achievements
│
├── claude.ts              # Claude API integration
│                          # - analyzeJobDescription()
│                          #   Extract keywords from JD
│                          # - generateLaTeXResume()
│                          #   Create ATS-optimized LaTeX
│                          # - generateCoverLetter()
│                          #   Create compelling cover letter
│
├── latex-compiler.ts      # LaTeX compilation
│                          # - compileLatexToPDF()
│                          #   Uses QuickLaTeX API
│                          # - Fallback: placeholder PDF
│
└── store.ts               # Zustand state management
                           # - Job description, output type
                           # - Generated content
                           # - UI state (active tab)
                           # - Loading & error states
```

### API Routes

```
app/
├── api/
│   ├── analyze/route.ts     # POST /api/analyze
│   │                        # Input: jobDescription
│   │                        # Output: ATSAnalysis
│   │
│   └── generate/route.ts    # POST /api/generate
│                            # Input: jobDescription, outputType, context
│                            # Output: GeneratedContent
│
├── layout.tsx               # Root layout
├── page.tsx                 # Main page (SSR client component)
└── globals.css              # Global Tailwind styles
```

---

## Key Design Decisions

### 1. Why `NEXT_PUBLIC_*` API Keys?
These variables are exposed to the browser intentionally because:
- This is an **internal, personal tool** (not public-facing)
- Simplifies setup without backend infrastructure
- For production/deployment, migrate to backend-only API calls

### 2. Why Zustand?
- Lightweight state management (no Redux boilerplate)
- Perfect for this single-page, focused use case
- Easy to add persistence (localStorage) later

### 3. Why QuickLaTeX?
- Serverless (no local pdflatex dependency)
- Works in deployment environments
- Fallback to plain LaTeX if compilation fails

### 4. Why Claude Opus?
- Most capable Claude model (best for creative writing tasks)
- Better at understanding nuanced job descriptions
- Worth the extra cost for quality

---

## Prompt Engineering Strategy

### JD Analysis Prompt
Asks Claude to:
1. Extract technical keywords (max 15)
2. Identify required skills (max 10)
3. Determine seniority level
4. List 3-5 critical requirements

**Output Format**: Strict JSON for parsing

### Resume Generation Prompt
Instructs Claude to:
1. Incorporate JD keywords **naturally** (avoid keyword stuffing)
2. Tailor experience to match requirements
3. Use action verbs + quantifiable metrics
4. Follow classic LaTeX resume structure
5. Make it compelling AND ATS-friendly

**Key Constraint**: "Output ONLY valid LaTeX code"

### Cover Letter Prompt
Guides Claude to:
1. Open with compelling hook
2. Align with job requirements
3. Highlight relevant achievements
4. Show enthusiasm
5. Strong call-to-action

**Output**: Both plain text + HTML for flexibility

---

## Testing & Validation

### Unit Testing Strategy
```typescript
// Example: Test prompt parsing
test('analyzeJobDescription extracts keywords', async () => {
  const jd = "We need a React expert...";
  const result = await analyzeJobDescription(jd);
  expect(result.keywords).toContain('React');
  expect(result.keywords.length).toBeLessThanOrEqual(15);
});
```

### Integration Testing
1. Use real job descriptions from LinkedIn
2. Validate LaTeX compiles without errors
3. Check generated content includes user data
4. Verify downloads work

### Manual Testing Checklist
- [ ] Generate resume from real job posting
- [ ] Download PDF and verify formatting
- [ ] Edit LaTeX and test recompilation
- [ ] Generate cover letter and edit text
- [ ] Test with "Additional Context" field
- [ ] Test "Resume", "Cover Letter", and "Both" modes

---

## Performance Considerations

### Current Bottlenecks
1. **Claude API latency**: ~5-15 seconds per generation
   - Mitigation: Add loading states, show progress
2. **PDF compilation**: Can be slow with QuickLaTeX
   - Mitigation: Cache PDFs, offer LaTeX-only fallback
3. **No caching**: Every request hits Claude
   - Future: Add localStorage caching for same JDs

### Optimization Roadmap
1. Cache analyzed JDs (avoid re-analyzing)
2. Add request debouncing
3. Stream LaTeX generation for real-time preview
4. Use Claude's batching API for multiple generations

---

## Deployment Guide

### Local Development
```bash
npm install
# .env.local with API keys
npm run dev
```

### Production (Vercel)
```bash
# Build locally first
npm run build

# Deploy
vercel --prod

# Add env vars in Vercel dashboard
# Settings → Environment Variables
```

### Post-Deployment
- [ ] Test generation on live URL
- [ ] Monitor Claude API usage
- [ ] Set up alerts for API failures
- [ ] Review generated content quality

---

## Future Enhancements

### Phase 2: Multiple Templates
- [ ] Add different resume templates (ATS, creative, two-column)
- [ ] User-selectable styles

### Phase 3: Smart Features
- [ ] Salary negotiation module
- [ ] Interview prep based on JD
- [ ] Company research integration
- [ ] Job application tracker

### Phase 4: Collaboration
- [ ] Share generated resumes/cover letters
- [ ] Feedback from mentors
- [ ] Version history

### Phase 5: Monetization (Optional)
- [ ] Freemium model (limited generations)
- [ ] Premium: unlimited + advanced features
- [ ] B2B: Sell to career coaches

---

## Debugging Tips

### Check Claude Response
Add to `lib/claude.ts`:
```typescript
console.log('Claude response:', message.content);
```

### Validate JSON Parsing
```typescript
try {
  const parsed = JSON.parse(responseText);
} catch (e) {
  console.error('Parse error:', responseText);
}
```

### Test PDF Generation
Visit QuickLaTeX API directly:
```bash
curl -X POST https://quicklatex.com/api/v3/latex/ \
  -F "latex=\documentclass{article}\begin{document}Hello\end{document}" \
  -F "mode=2"
```

---

## Security Notes

### API Keys
- Keep `.env.local` in `.gitignore` ✓
- Don't commit API keys
- Rotate keys quarterly

### Input Validation
- Sanitize job descriptions (prevent prompt injection)
- Validate file uploads if added
- Rate-limit API endpoints

### User Data
- Don't store JDs or generated content on server (unless needed)
- Implement authentication if deployed publicly
- GDPR compliance if user data stored

---

## Glossary

| Term | Definition |
|------|-----------|
| **ATS** | Applicant Tracking System - automated software that parses resumes |
| **Prompt Engineering** | Crafting effective instructions for Claude |
| **LaTeX** | Markup language for professional documents |
| **QuickLaTeX** | Serverless API for compiling LaTeX to PDF |
| **Zustand** | Lightweight state management library |

---

## Contact & Questions

For architecture questions or feature requests:
- Email: ma2784@njit.edu
- GitHub: https://github.com/mayukha-arn

---

**Last Updated**: 2024
**Status**: Active Development
**License**: Internal Use
