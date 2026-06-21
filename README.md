# Auto-Apply ATS Optimizer

A powerful web application that leverages Claude AI to generate ATS-optimized resumes and cover letters tailored to specific job descriptions.

## Features

✨ **AI-Powered Generation**: Uses Claude API to intelligently tailor resumes and cover letters
🎯 **ATS Optimization**: Automatically extracts keywords and requirements from job descriptions
📄 **Multiple Formats**: Generate resumes as LaTeX + PDF, and cover letters as editable text/HTML
⚡ **Real-Time Preview**: Live preview of generated documents
📥 **Easy Downloads**: Download resumes as PDF or cover letters as text/HTML
🎨 **Dark Theme UI**: Sleek dark blue + cyan aesthetic for a modern look

## Tech Stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes (Node.js)
- **AI**: Multiple providers (Groq, Google Gemini, Hugging Face) - all FREE
- **PDF Generation**: QuickLaTeX API (serverless LaTeX compiler)
- **State Management**: Zustand
- **Code Editor**: React Syntax Highlighter

## Prerequisites

- Node.js 18+ and npm/yarn
- An Anthropic Claude API key
- (Optional) QuickLaTeX API key for PDF compilation

## Setup Instructions

### 1. Clone the Repository

```bash
cd /Users/mayukhaarn/Documents/GitHub/resume-coverletter
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env.local` file in the project root:

```bash
cp .env.local.example .env.local
```

Then add your LLM provider key. Choose ONE:

**Option A: Anthropic Claude (Most Capable)**
```
NEXT_PUBLIC_LLM_PROVIDER=claude
NEXT_PUBLIC_ANTHROPIC_API_KEY=sk-ant-... # Get from https://console.anthropic.com
```

**Option B: Groq (FREE - Fastest)**
```
NEXT_PUBLIC_LLM_PROVIDER=groq
NEXT_PUBLIC_GROQ_API_KEY=gsk_... # Get from https://console.groq.com
```

**Option C: Google Gemini (FREE)**
```
NEXT_PUBLIC_LLM_PROVIDER=gemini
NEXT_PUBLIC_GEMINI_API_KEY=AIzaSy_... # Get from https://makersuite.google.com/app/apikey
```

**Option D: Hugging Face (FREE)**
```
NEXT_PUBLIC_LLM_PROVIDER=huggingface
NEXT_PUBLIC_HF_API_KEY=hf_... # Get from https://huggingface.co/settings/tokens
```

Groq, Gemini, and Hugging Face are **completely free** for personal use! Claude requires a paid API key. See `LLM_PROVIDERS.md` for detailed comparison.

**Important**: These are marked as `NEXT_PUBLIC_*` because they need to be accessible from the browser. In a production environment, you'd want to use a backend service to protect API keys. For this internal tool, it's acceptable.

### 4. Run the Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:3000`

### 5. Build for Production

```bash
npm run build
npm start
```

## Usage

1. **Paste Job Description**: Copy and paste the complete job description into the input area
2. **Add Context (Optional)**: Include any additional information (e.g., "Emphasize React Native experience")
3. **Select Output**: Choose to generate Resume, Cover Letter, or Both
4. **Click Generate**: The app will analyze the JD and generate tailored content
5. **Review & Edit**: Edit the LaTeX code or cover letter text as needed
6. **Download**: Download PDF (resume) or text/HTML files

## Project Structure

```
├── app/
│   ├── api/
│   │   ├── analyze/         # Job description analysis endpoint
│   │   └── generate/        # Content generation endpoint
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Main page
│   └── globals.css          # Global styles
├── components/
│   ├── Header.tsx           # App header
│   ├── InputPanel.tsx       # Input form panel
│   ├── OutputPanel.tsx      # Output display panel
│   ├── ResumeTab.tsx        # Resume viewer/editor
│   └── CoverLetterTab.tsx   # Cover letter editor
├── lib/
│   ├── types.ts             # TypeScript interfaces
│   ├── user-context.ts      # User background data
│   ├── claude.ts            # Claude AI integration
│   ├── latex-compiler.ts    # LaTeX to PDF compilation
│   └── store.ts             # Zustand state management
├── public/                  # Static assets
├── .env.local               # Environment variables (not in git)
├── next.config.js           # Next.js configuration
├── tailwind.config.ts       # Tailwind CSS configuration
└── tsconfig.json            # TypeScript configuration
```

## API Endpoints

### POST `/api/analyze`

Analyzes a job description to extract keywords, skills, and requirements.

**Request**:
```json
{
  "jobDescription": "..."
}
```

**Response**:
```json
{
  "keywords": [...],
  "skills": [...],
  "experience_level": "mid",
  "key_requirements": [...]
}
```

### POST `/api/generate`

Generates resume and/or cover letter based on job description.

**Request**:
```json
{
  "jobDescription": "...",
  "outputType": "both",
  "additionalContext": "..."
}
```

**Response**:
```json
{
  "resume": {
    "latex": "...",
    "pdfUrl": "..."
  },
  "coverLetter": {
    "html": "...",
    "text": "..."
  },
  "analysis": {...}
}
```

## Customization

### Updating User Context

Edit `/lib/user-context.ts` to update your personal information, skills, experience, education, and projects. This data is used by Claude to generate tailored resumes and cover letters.

### Modifying the Resume Format

Edit the LaTeX template prompts in `/lib/claude.ts` under the `generateLaTeXResume` function to customize the resume format, sections, or styling.

### Changing the UI Theme

Edit the color scheme in `/tailwind.config.ts`:
- Dark backgrounds: `dark-bg`, `dark-secondary`, `dark-tertiary`
- Accents: `accent-cyan`, `accent-blue`
- Text colors: `text-primary`, `text-secondary`

## Deployment to Vercel

### Prerequisites
- Vercel account and CLI installed
- GitHub repository with this project

### Steps

1. **Push to GitHub**:
   ```bash
   git add .
   git commit -m "Initial commit: Auto-Apply ATS Optimizer"
   git push origin main
   ```

2. **Connect to Vercel**:
   ```bash
   npm install -g vercel
   vercel
   ```

3. **Add Environment Variables**:
   In the Vercel dashboard:
   - Go to Settings → Environment Variables
   - Add `NEXT_PUBLIC_ANTHROPIC_API_KEY` and `NEXT_PUBLIC_QUICKLATEX_API_KEY`

4. **Deploy**:
   ```bash
   vercel --prod
   ```

Your app will be live at `https://your-project.vercel.app`

## Security Considerations

⚠️ **Important**: This tool stores API keys in environment variables. While convenient for development, consider these for production:

1. **Protect API Keys**: Use a backend service (not `NEXT_PUBLIC_*`) to make API calls
2. **Rate Limiting**: Add rate limiting to API routes to prevent abuse
3. **Authentication**: Add user authentication if deploying publicly
4. **Input Validation**: Sanitize job descriptions and cover letters

## Troubleshooting

### "API Key is invalid"
- Verify your Anthropic API key is correct
- Check it starts with `sk-ant-`

### PDF generation fails
- QuickLaTeX API might be rate-limited
- Fallback to plain LaTeX code (you can compile locally with `pdflatex`)

### Styling not showing
- Clear `.next/` folder: `rm -rf .next`
- Restart dev server

## Future Enhancements

- [ ] Support for multiple resume templates
- [ ] Email integration to send applications directly
- [ ] Job tracking dashboard
- [ ] Salary negotiation assistant
- [ ] Interview preparation module
- [ ] Company research integration
- [ ] Multi-language support

## License

Internal use only.

## Support

For issues or suggestions, contact: ma2784@njit.edu

---

Built with ❤️ using Claude AI and Next.js
