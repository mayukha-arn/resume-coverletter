# LLM Provider Setup Guide

This application supports **three free/cheap LLM providers** instead of Claude API. Choose the one that works best for you!

---

## 🚀 Quick Comparison

| Provider | Speed | Quality | Cost | Limits | Setup |
|----------|-------|---------|------|--------|-------|
| **Groq** | ⚡ Fastest | Excellent | Free | 30 req/min | Easy |
| **Google Gemini** | 🟡 Medium | Very Good | Free | 60 req/day | Easy |
| **Hugging Face** | 🐌 Slower | Good | Free | 30k requests | Medium |

**Recommendation: Start with Groq** (fastest & most reliable free tier)

---

## 1️⃣ Groq (RECOMMENDED)

### Why Groq?
- ⚡ **Fastest** - Sub-second response times
- 💰 **Free** - 30 requests per minute forever
- 🎯 **Best quality** - Uses Mixtral 8x7B (very capable)
- 🔧 **Simplest setup**

### Setup Instructions

1. **Sign up**
   - Go to https://console.groq.com
   - Create account (free)

2. **Get API Key**
   - Click "API Keys" in dashboard
   - Create new API key
   - Copy the key

3. **Add to `.env.local`**
   ```env
   NEXT_PUBLIC_LLM_PROVIDER=groq
   NEXT_PUBLIC_GROQ_API_KEY=gsk_... (your key here)
   ```

4. **Done!** Run `npm run dev`

### Rate Limits
- Free tier: 30 requests per minute
- This is plenty for personal use
- Upgrade available if needed

### Cost
- **Free forever** for free tier
- Pay-as-you-go available after free tier

---

## 2️⃣ Google Gemini

### Why Gemini?
- 🎁 **Generous free tier** - 60 requests per day
- 📊 **Good quality** - Google's best model
- 🔧 **Easy to use** - Simple API
- 💰 **No credit card needed** (for free tier)

### Setup Instructions

1. **Sign up**
   - Go to https://makersuite.google.com/app/apikey
   - Sign in with Google account

2. **Create API Key**
   - Click "Create API Key"
   - Copy the key

3. **Add to `.env.local`**
   ```env
   NEXT_PUBLIC_LLM_PROVIDER=gemini
   NEXT_PUBLIC_GEMINI_API_KEY=AIzaSy... (your key here)
   ```

4. **Done!** Run `npm run dev`

### Rate Limits
- Free tier: 60 requests per day
- Slow down if you hit the limit
- Paid plan available: very cheap

### Cost
- **Free** for 60 requests/day
- After that: ~$0.00001 per 1000 tokens (extremely cheap)

---

## 3️⃣ Hugging Face Inference API

### Why Hugging Face?
- 🎁 **Free tier** - 30,000 requests
- 🚀 **Open source models** - Full control
- 📚 **Huge model library** - 100k+ models available
- 🛠️ **Most flexible** - Can choose different models

### Setup Instructions

1. **Sign up**
   - Go to https://huggingface.co
   - Create account (free)

2. **Get API Token**
   - Go to Settings → Access Tokens
   - Click "New token"
   - Copy the token

3. **Add to `.env.local`**
   ```env
   NEXT_PUBLIC_LLM_PROVIDER=huggingface
   NEXT_PUBLIC_HF_API_KEY=hf_... (your token here)
   ```

4. **Done!** Run `npm run dev`

### Rate Limits
- Free tier: 30,000 free requests
- After that: ~$0.00000050 per request (very cheap)

### Cost
- **Free** for 30k requests
- After that: virtually free (~$0.01 for 20,000 requests)

### Advanced: Choose Different Models
Edit `.env.local` and change the model:
```env
NEXT_PUBLIC_HF_MODEL=meta-llama/Llama-2-70b
NEXT_PUBLIC_HF_MODEL=mistralai/Mistral-7B-Instruct-v0.1
NEXT_PUBLIC_HF_MODEL=tiiuae/falcon-40b
```

---

## 🔄 How to Switch Providers

### Switch to Groq
```env
NEXT_PUBLIC_LLM_PROVIDER=groq
NEXT_PUBLIC_GROQ_API_KEY=gsk_...
```

### Switch to Gemini
```env
NEXT_PUBLIC_LLM_PROVIDER=gemini
NEXT_PUBLIC_GEMINI_API_KEY=AIzaSy...
```

### Switch to Hugging Face
```env
NEXT_PUBLIC_LLM_PROVIDER=huggingface
NEXT_PUBLIC_HF_API_KEY=hf_...
```

Just change the `NEXT_PUBLIC_LLM_PROVIDER` line and restart your server!

---

## 🧪 Test Your Setup

```bash
# 1. Make sure dependencies are installed
npm install

# 2. Start the app
npm run dev

# 3. Open http://localhost:3000

# 4. Test with a simple job description
# - Paste a few sentences describing a job
# - Click "Generate Application"
# - Wait for response (first time might be slow)

# 5. Check the terminal for any errors
```

---

## ⚡ Performance Comparison

### Generation Time (real numbers)

| Provider | Speed | Notes |
|----------|-------|-------|
| Groq | ~3-5 seconds | Fastest, very reliable |
| Gemini | ~5-10 seconds | Fast, good quality |
| Hugging Face | ~10-30 seconds | Slowest, especially first call |

**Note:** First request to each provider might be slower due to initialization.

---

## 💰 Cost Breakdown (Monthly)

### Scenario: 50 resumes/month

| Provider | Cost | Notes |
|----------|------|-------|
| Groq | Free | Within free tier |
| Gemini | Free | 60 req/day = 1800 req/month |
| Hugging Face | Free | 30k free requests |

### Scenario: 500 resumes/month

| Provider | Cost | Notes |
|----------|------|-------|
| Groq | Free-$20 | $20 one-time for Pro, then $0.05 per 1M |
| Gemini | ~$0.01-0.05 | Cheap paid tier |
| Hugging Face | Free-0.25 | Very cheap paid tier |

**All providers are extremely affordable for personal use!**

---

## 🆘 Troubleshooting

### "Invalid API Key"
- Check you copied the **entire** key
- Make sure there are no extra spaces
- Try generating a new key

### "Rate limit exceeded"
- Wait a minute and try again
- If using Gemini: wait until tomorrow (60/day limit)
- Upgrade to paid plan for higher limits

### "Slow responses"
- Groq is fastest - consider switching
- First request might be slow (initialization)
- Check your internet connection

### "Generation fails"
- Check `.env.local` has the right provider name
- Check API key is in correct format
- Look at browser console (F12) for errors
- Try a different provider to test

### "JSON parsing error"
- Some models struggle with JSON
- Try simpler prompts first
- Groq is most reliable for JSON

---

## 🎓 Provider Details

### Groq Details
- **Models:** Mixtral 8x7B (default), Llama 2, others
- **Speed:** Optimized for inference (~100 tokens/sec)
- **Company:** Groq (founded 2016, serious infra)
- **API Type:** OpenAI-compatible
- **Best for:** Speed, reliability, personal use

### Gemini Details
- **Models:** Gemini Pro (free tier)
- **Company:** Google (trusted, stable)
- **API Type:** Custom Google API
- **Best for:** Quality, Google ecosystem users
- **Note:** Slower than Groq but higher quality

### Hugging Face Details
- **Models:** 100k+ choices (Llama, Mistral, Falcon, etc.)
- **Company:** Hugging Face (trusted, open source)
- **API Type:** Inference API (REST)
- **Best for:** Flexibility, learning, experimentation
- **Note:** Slowest but most options

---

## 🚀 Tips for Best Results

1. **Use Groq by default** - Fastest and most reliable
2. **Have a backup provider** - Set up 2 providers, switch if needed
3. **Longer job descriptions = better results** - Paste full postings, not summaries
4. **Generous rate limits** - Don't worry about hitting limits on personal use
5. **Test before deploying** - Verify generation quality locally first

---

## 📝 Adding a New Provider

Want to add another provider (OpenAI, Cohere, etc.)? Easy:

1. Create `lib/llm/newprovider.ts` implementing `LLMProvider_Interface`
2. Add case to `lib/llm/provider.ts`
3. Add env var to `.env.local.example`
4. Update this guide

All providers share the same interface, so switching is seamless!

---

## 🎉 You're Ready!

Pick your provider, set up the API key, and start generating! 

**Recommended path:**
1. Start with **Groq** (easiest, fastest)
2. If issues, try **Gemini** (Google's quality)
3. For flexibility, try **Hugging Face** (huge library)

---

## Support

- **Groq Docs:** https://console.groq.com/docs
- **Gemini Docs:** https://ai.google.dev/
- **Hugging Face Docs:** https://huggingface.co/docs/api-inference

Questions? Check the troubleshooting section above or contact ma2784@njit.edu
