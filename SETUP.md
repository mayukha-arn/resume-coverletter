# Quick Start Setup Guide

## ⚡ 5-Minute Setup

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Create Environment File
```bash
cp .env.local.example .env.local
```

### Step 3: Add Your API Keys
Edit `.env.local` and add:
- Your Anthropic Claude API key (get from https://console.anthropic.com)
- Optional: QuickLaTeX API key for PDF compilation

### Step 4: Start Development Server
```bash
npm run dev
```

Open http://localhost:3000 in your browser

---

## 📋 First Test

1. Copy and paste a real job description (e.g., from LinkedIn, Lever, or Greenhouse)
2. Leave "Additional Context" blank or add specific guidance
3. Select "Both" to generate resume + cover letter
4. Click "✨ Generate Application"
5. Review the LaTeX code and cover letter
6. Download as PDF or text

---

## 🔑 Important API Keys

### Anthropic Claude API
- **Website**: https://console.anthropic.com
- **Get Key**: Sign up → Create API key
- **Pricing**: Pay-as-you-go (affordable for typical usage)
- **Models Used**: `claude-opus-4-1` (most capable for text generation)

### QuickLaTeX (Optional, for PDF generation)
- **Website**: https://quicklatex.com/api
- **Alternative**: Use local `pdflatex` or Overleaf API

---

## 🛠️ Customization Guide

### Update Your Resume Data
Edit `lib/user-context.ts`:
```typescript
// Update personalInfo
// Add/remove work experience
// Update skills by category
// Add projects
// Add certifications/achievements
```

### Change UI Colors
Edit `tailwind.config.ts`:
```typescript
colors: {
  'dark-bg': '#0a0e27',        // Main background
  'accent-cyan': '#00d9ff',    // Buttons, highlights
  // ... other colors
}
```

### Modify Resume Template
Edit `lib/claude.ts` in the `generateLaTeXResume()` function to change:
- Resume sections (add/remove)
- LaTeX formatting
- Template structure

---

## 🚀 Deployment Checklist

Before deploying to Vercel:

- [ ] Update `lib/user-context.ts` with real resume data
- [ ] Test generation locally with 2-3 real job descriptions
- [ ] Add `NEXT_PUBLIC_ANTHROPIC_API_KEY` to Vercel environment
- [ ] Review all generated content for accuracy
- [ ] Test PDF download functionality

### Deploy to Vercel
```bash
npm run build  # Test build locally first
vercel --prod
```

---

## 🐛 Common Issues

| Issue | Solution |
|-------|----------|
| "Invalid API key" | Verify key starts with `sk-ant-` |
| PDF doesn't generate | Try downloading LaTeX and compiling locally with `pdflatex` |
| Styles look broken | Clear `.next/` and restart: `rm -rf .next && npm run dev` |
| Slow generation | Claude API might be rate-limited; wait a moment and retry |

---

## 📚 Project Files Map

| File | Purpose |
|------|---------|
| `app/page.tsx` | Main UI layout |
| `lib/user-context.ts` | Your resume data (UPDATE THIS!) |
| `lib/claude.ts` | Claude prompts & AI logic |
| `components/*` | React components (Input, Output, Tabs) |
| `app/api/*` | Backend API endpoints |

---

## 💡 Pro Tips

1. **Better Results**: More detailed job descriptions = better outputs
2. **Edit Before Download**: Always review generated content for accuracy
3. **Test PDFs**: If QuickLaTeX fails, compile LaTeX locally with `pdflatex`
4. **Reuse Outputs**: Edit cover letters and save as templates for similar roles

---

## ❓ Questions?

- Check `README.md` for detailed documentation
- Review `lib/claude.ts` for prompt engineering
- Check error logs: `npm run dev` shows full error messages

Happy job hunting! 🎯
