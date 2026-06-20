# Deployment Guide: Vercel

This guide walks you through deploying the Auto-Apply ATS Optimizer to Vercel.

## Prerequisites

- GitHub account (with this repo pushed)
- Vercel account (free tier is sufficient)
- Anthropic API key

## Option 1: Deploy via Vercel Dashboard (Easiest)

### 1. Push to GitHub
```bash
cd /Users/mayukhaarn/Documents/GitHub/resume-coverletter

git add .
git commit -m "feat: Initial Auto-Apply ATS Optimizer release"
git push origin main
```

### 2. Connect to Vercel

Go to **https://vercel.com/new**

1. Click "Import Git Repository"
2. Select GitHub and authorize
3. Find and select `resume-coverletter` repository
4. Click "Import"

### 3. Configure Environment Variables

On the "Configure Project" page:

1. Click "Environment Variables"
2. Add the following variables:

| Variable Name | Value | Note |
|--------------|-------|------|
| `NEXT_PUBLIC_ANTHROPIC_API_KEY` | `sk-ant-...` | Get from https://console.anthropic.com |
| `NEXT_PUBLIC_QUICKLATEX_API_KEY` | (optional) | For PDF compilation |

3. Click "Deploy"

### 4. Done! ✨

Your app will be live at: `https://resume-coverletter.vercel.app` (or custom domain)

---

## Option 2: Deploy via Vercel CLI

### 1. Install Vercel CLI
```bash
npm install -g vercel
```

### 2. Login to Vercel
```bash
vercel login
```

### 3. Deploy
```bash
cd /Users/mayukhaarn/Documents/GitHub/resume-coverletter
vercel --prod
```

### 4. Add Environment Variables
During deployment, Vercel will prompt for environment variables. Or add them afterward:

```bash
vercel env add NEXT_PUBLIC_ANTHROPIC_API_KEY
# (Then paste your API key)
```

---

## Post-Deployment Checklist

### 1. Test the App
- [ ] Visit your Vercel URL
- [ ] Paste a test job description
- [ ] Generate resume + cover letter
- [ ] Test PDF download
- [ ] Test cover letter text download

### 2. Monitor Performance
```bash
vercel analytics
```

### 3. Set Up Error Alerts
In Vercel Dashboard:
1. Settings → Integrations
2. Enable error notifications (Slack, email, etc.)

### 4. Check API Usage
Monitor your Anthropic API usage:
- Dashboard: https://console.anthropic.com
- Usage might show $0.01-0.05 per generation

---

## Custom Domain (Optional)

### 1. Connect Domain
In Vercel Dashboard:
1. Project Settings → Domains
2. Add your custom domain
3. Follow DNS setup instructions

### 2. Example Domains
```
resume.yourname.com
ats-optimizer.yourname.com
apply.yourname.com
```

---

## Scaling & Performance

### Current Limits
- Vercel free tier: unlimited requests
- Claude API: rate-limited by pricing tier
- QuickLaTeX: free tier works for typical usage

### If You Hit Rate Limits

**Option A: Upgrade Claude Plan**
- Free tier: 5 requests/min
- Upgrade to paid for unlimited

**Option B: Add Caching**
Edit `app/api/generate/route.ts`:
```typescript
// Cache successful generations for 1 hour
res.headers.set('Cache-Control', 'max-age=3600');
```

**Option C: Use Batch API**
Anthropic offers batch processing API for cost savings:
```typescript
// Generate 10 resumes overnight at 50% discount
```

---

## Troubleshooting

### "Deployment Failed"
Check build logs:
1. Vercel Dashboard → Deployments → Failed deployment
2. View build logs
3. Common issues:
   - Missing environment variables
   - Invalid TypeScript
   - npm install failure

### "API Key is invalid"
1. Double-check the key in Vercel dashboard
2. Ensure it starts with `sk-ant-`
3. Verify key hasn't expired

### "PDF generation fails"
1. Check QuickLaTeX API is accessible
2. Fall back to plain LaTeX download
3. User can compile locally with `pdflatex`

### Slow generation times
1. Claude API might be slow
2. Add timeout handling:
```typescript
const timeout = new Promise((_, reject) =>
  setTimeout(() => reject(new Error('Timeout')), 30000)
);
```

---

## Environment Variables Reference

### Production (Vercel)
```env
NEXT_PUBLIC_ANTHROPIC_API_KEY=sk-ant-...
NEXT_PUBLIC_QUICKLATEX_API_KEY=your_key
```

### Development (Local)
`.env.local`:
```env
NEXT_PUBLIC_ANTHROPIC_API_KEY=sk-ant-...
NEXT_PUBLIC_QUICKLATEX_API_KEY=your_key
```

---

## CI/CD Pipeline

Vercel automatically:
- Runs `npm run build` on every push
- Deploys to preview URL on pull requests
- Deploys to production on merge to `main`

### Custom Build Command
If needed, edit in Vercel Dashboard → Settings:
- Build Command: `npm run build`
- Output Directory: `.next`
- Install Command: `npm install`

---

## Monitoring & Logs

### View Live Logs
```bash
vercel logs
```

### View Deployment History
In Vercel Dashboard → Deployments

### Error Tracking
- Vercel integrates with Sentry
- Or check browser console on production

---

## Rollback

If something breaks:
```bash
vercel rollback
```

Or in Dashboard:
1. Deployments
2. Find previous good version
3. Click "..." → Promote to Production

---

## Cost Estimation

### Vercel
- **Free tier**: Included (no cost)
- **Pro tier**: $20/month (for analytics, team features)

### Anthropic Claude API
- **Usage-based**: ~$0.01-0.05 per generation
- **Free tier**: 5 requests/min available

### Total Monthly Cost
- **Free**: $0 (if within free tier limits)
- **Typical**: $10-30/month (if generating 500+ resumes)
- **Heavy**: $50+/month (if generating 2000+ resumes)

---

## Security Best Practices

### 1. Keep API Keys Secret
- ✅ Use environment variables
- ✗ Don't commit to git
- ✗ Don't expose in client code (except NEXT_PUBLIC_* which are intentional here)

### 2. Enable Vercel Protection
Dashboard → Settings → Security:
- Enable "Password Protection" for private preview
- Set branch protection rules

### 3. Rotate Keys Periodically
```bash
# Generate new API key in Anthropic console
# Update Vercel env vars
# Delete old key
```

---

## Advanced: Serverless Functions

Vercel automatically creates serverless functions from API routes:
- `/api/analyze` → AWS Lambda
- `/api/generate` → AWS Lambda

These are:
- **Automatically scaled**: Handle spikes automatically
- **Cold-started**: First request might be slow (~1-2s)
- **Billed by**: Request duration + execution time

---

## Support & Resources

- Vercel Docs: https://vercel.com/docs
- Anthropic API: https://docs.anthropic.com
- Next.js: https://nextjs.org/docs

---

**Ready to deploy?** Start with **Option 1: Deploy via Vercel Dashboard** - it's the easiest! 🚀
