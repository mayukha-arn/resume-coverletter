# 🚀 START HERE - Auto-Apply ATS Optimizer

Welcome! Your complete AI-powered resume and cover letter generator is ready. Follow these steps to get started.

---

## ⚡ Step 1: Setup (2 minutes)

### 1.1 Install Dependencies
```bash
npm install
```

### 1.2 Create Environment File
```bash
cp .env.local.example .env.local
```

### 1.3 Choose an LLM Provider & Get API Key

You have **4 options** - pick one:

**🤖 Anthropic Claude (Most Capable)**
1. Go to https://console.anthropic.com
2. Sign up and create API key
3. Paste in `.env.local`:
```
NEXT_PUBLIC_LLM_PROVIDER=claude
NEXT_PUBLIC_ANTHROPIC_API_KEY=sk-ant-YOUR_KEY_HERE
```
**Why:** Most capable, best quality (requires payment)

**OR 🚀 Groq (RECOMMENDED for Free - Fastest)**
1. Go to https://console.groq.com
2. Sign up (free)
3. Create API key
4. Paste in `.env.local`:
```
NEXT_PUBLIC_LLM_PROVIDER=groq
NEXT_PUBLIC_GROQ_API_KEY=gsk_YOUR_KEY_HERE
```

**OR 🌐 Google Gemini**
1. Go to https://makersuite.google.com/app/apikey
2. Create API key
3. Paste in `.env.local`:
```
NEXT_PUBLIC_LLM_PROVIDER=gemini
NEXT_PUBLIC_GEMINI_API_KEY=AIzaSy_YOUR_KEY_HERE
```

**OR 🤗 Hugging Face**
1. Go to https://huggingface.co
2. Create account, get API token
3. Paste in `.env.local`:
```
NEXT_PUBLIC_LLM_PROVIDER=huggingface
NEXT_PUBLIC_HF_API_KEY=hf_YOUR_KEY_HERE
```

**See `LLM_PROVIDERS.md` for detailed comparison.**

### 1.4 Start the App
```bash
npm run dev
```

Open http://localhost:3000 in your browser ✨

---

## 📝 Step 2: Customize Your Data (5 minutes)

Open `lib/user-context.ts` and update these sections with YOUR actual information:

```typescript
// 1. Your name, email, phone
personalInfo: {
  name: 'YOUR NAME',
  email: 'your@email.com',
  phone: '+1 (XXX) XXX-XXXX',
  location: 'Your City, State',
  github: 'https://github.com/yourusername',
  linkedin: 'https://linkedin.com/in/yourprofile',
}

// 2. Your professional summary
summary: 'Write a 2-3 sentence summary about yourself...',

// 3. Your skills (organized by category)
skills: [
  {
    category: 'Frontend',
    items: ['React', 'TypeScript', 'Tailwind CSS', ...],
  },
  // Add more categories...
]

// 4. Your work experience (with achievements)
experience: [
  {
    company: 'Company Name',
    position: 'Your Job Title',
    startDate: 'Jan 2023',
    endDate: 'Present',
    description: [
      'Achievement with metric: Improved X by 50%',
      'Built Y feature that helps Z...',
      'Shipped Q product to 10,000+ users',
    ],
  },
  // Add more jobs...
]

// 5. Your education
education: [
  {
    institution: 'University Name',
    degree: 'Bachelor of Science',
    field: 'Computer Science',
    graduationDate: 'May 2024',
    gpa: '3.8/4.0', // optional
  },
]

// 6. Your projects (optional)
projects: [
  {
    name: 'Project Name',
    description: 'What does it do?',
    technologies: ['React', 'Node.js', ...],
    link: 'https://github.com/...',
  },
]

// 7. Your achievements (optional)
achievements: [
  {
    title: 'Award Name',
    description: 'Why you got it',
    date: '2024',
  },
]
```

**Tips:**
- Use specific metrics (numbers, percentages, impact)
- Focus on achievements, not just responsibilities
- Keep descriptions concise but compelling
- Include links to GitHub, portfolio, etc.

---

## 🎯 Step 3: Generate Your First Resume (2 minutes)

1. **Find a job posting** (LinkedIn, Lever, Greenhouse, etc.)
2. **Copy the entire job description** (full text)
3. **Paste into the app** → "Job Description" textarea
4. **(Optional) Add context** → "Additional Context" (e.g., "Emphasize React Native experience")
5. **Select output** → Choose "Resume", "Cover Letter", or "Both"
6. **Click "✨ Generate Application"**
7. **Review the output**:
   - LaTeX code appears in the left panel
   - PDF preview shows on the right
   - Cover letter appears in second tab
8. **Download**:
   - Click "📥 Download PDF" for resume
   - Click "📥 Download .txt" for cover letter

---

## 🎨 Step 4: Customize the Look (Optional)

Want to change colors? Edit `tailwind.config.ts`:

```typescript
colors: {
  'dark-bg': '#0a0e27',        // Main background (dark blue)
  'dark-secondary': '#16213e', // Card background
  'dark-tertiary': '#1a2a4a',  // Borders
  'accent-cyan': '#00d9ff',    // Buttons, highlights
  'accent-blue': '#0099ff',    // Hover states
  'text-primary': '#f5f5f5',   // Main text (white)
  'text-secondary': '#b0b0b0', // Secondary text (gray)
}
```

**Popular combinations:**
- **Dark Green**: `dark-bg: '#0a1f0f'`, `accent-cyan: '#00ff88'`
- **Purple**: `dark-bg: '#1a0a2e'`, `accent-cyan: '#ff006e'`
- **Orange**: `dark-bg: '#0f0a00'`, `accent-cyan: '#ff6b00'`

---

## 🚀 Step 5: Deploy to Production (Optional)

When you're ready to deploy, use Vercel for free hosting:

### Option A: Use Vercel Dashboard (Easiest)
1. Push to GitHub: `git push origin main`
2. Go to https://vercel.com/new
3. Select "Import Git Repository"
4. Choose your `resume-coverletter` repo
5. Add environment variable: `NEXT_PUBLIC_ANTHROPIC_API_KEY=sk-ant-...`
6. Click "Deploy"

Your app goes live instantly! 🎉

### Option B: Use Vercel CLI
```bash
npm install -g vercel
vercel login
vercel --prod
```

---

## 📚 What's in Each File?

| File | What to Do |
|------|-----------|
| `lib/user-context.ts` | ⭐ **EDIT THIS** - Add your resume data |
| `app/page.tsx` | Main UI layout (don't need to edit) |
| `lib/claude.ts` | AI prompts (can customize if you want) |
| `tailwind.config.ts` | Colors and theme (edit for custom styling) |
| `.env.local` | **KEEP PRIVATE** - Your API keys |

---

## ❓ Troubleshooting

### "npm install fails"
```bash
# Try clearing npm cache
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### "API Key invalid" error
- Check the key starts with `sk-ant-`
- Go to https://console.anthropic.com and create a new key
- Make sure you copied the entire key (it's long!)

### "Styles look broken"
```bash
rm -rf .next
npm run dev
```

### "PDF doesn't generate"
- Download the LaTeX code instead
- Compile locally: `pdflatex resume.tex` (requires LaTeX installed)
- Or paste into https://www.overleaf.com to compile online

### "Generation is slow"
- Claude API might be rate-limited
- Wait 30 seconds and try again
- Check your API usage: https://console.anthropic.com

---

## 💡 Pro Tips

1. **Test multiple times** with different job postings to see quality
2. **Edit before sending** - Always review generated content
3. **Save outputs** - Keep generated resumes for records
4. **Use keywords** - More detailed JDs = better outputs
5. **Get feedback** - Share with mentors or friends
6. **Track results** - Note which jobs you applied to

---

## 📋 Your Checklist

- [ ] Installed dependencies (`npm install`)
- [ ] Created `.env.local` and added API key
- [ ] Updated `lib/user-context.ts` with your data
- [ ] Started dev server (`npm run dev`)
- [ ] Tested with a real job description
- [ ] Downloaded and reviewed PDF
- [ ] Tested cover letter generation
- [ ] (Optional) Customized colors in `tailwind.config.ts`
- [ ] (Optional) Deployed to Vercel

---

## 🎓 Next Steps

1. **Read QUICKSTART.txt** - Quick reference guide
2. **Read README.md** - Full feature documentation
3. **Read CLAUDE.md** - Architecture details (if you want to customize further)
4. **Read VERCEL_DEPLOYMENT.md** - Deployment instructions (when ready)

---

## 🎯 Your Workflow

```
1. Find job posting
      ↓
2. Copy job description
      ↓
3. Paste into app
      ↓
4. Click "Generate"
      ↓
5. Review resume + cover letter
      ↓
6. Download files
      ↓
7. Submit application
      ↓
8. Get the job! 🎉
```

---

## 💬 Need Help?

- **Stuck on setup?** → Read SETUP.md
- **How do I...?** → Read README.md
- **Want to deploy?** → Read VERCEL_DEPLOYMENT.md
- **Error messages?** → Check browser console (Press F12)
- **Still stuck?** → Email ma2784@njit.edu

---

## 🎉 You're Ready!

Your AI-powered resume and cover letter generator is set up. Now go:

1. ✅ Customize your data
2. ✅ Generate your first resume
3. ✅ Download and review
4. ✅ Submit awesome applications
5. ✅ Get hired! 🚀

---

**Happy job hunting!**

Built with ❤️ using Claude AI and Next.js

---

*Questions?* Check START_HERE.md → QUICKSTART.txt → SETUP.md → README.md

Next: Open `lib/user-context.ts` and add your resume data →
