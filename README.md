# CV Semantic Search

A semantic search system that finds "mobile developers" even when CVs only mention iOS, Android, Swift, Kotlin - powered by **Cohere embeddings** (FREE tier!)

## 🎯 The Challenge

How do you find "mobile developers" when CVs never explicitly say "mobile developer" but only list:
- iOS, Android, Swift, Kotlin, Flutter
- Xcode, Android Studio, Firebase
- Mobile UI/UX, App Store deployment

**Answer**: Semantic embeddings from Cohere that understand iOS/Android = mobile development!

## ✨ Features

- 🔍 **Semantic Search**: Finds candidates by understanding skill relationships
- 🌍 **Multilingual**: Works with CVs in English, Spanish, French, German
- 📊 **100 Real CVs**: Diverse dataset across 6 tech categories
- 🤖 **Cohere Embeddings**: High-quality embed-english-v3.0 model (1024 dimensions)
- 💰 **FREE**: 1000 API calls/month on Cohere's free tier
- ⚡ **Fast**: Vector similarity search with cosine similarity
- 🎨 **Beautiful UI**: Next.js web interface with real-time search

## 🚀 Quick Start

### 1. Setup Cohere API Key (FREE!)

Get your FREE API key from [Cohere Dashboard](https://dashboard.cohere.com/api-keys)

Update `.env.local`:
```bash
COHERE_API_KEY=your-cohere-api-key-here
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Generate Embeddings

```bash
npx tsx scripts/generateEmbeddings.ts
```

This will generate embeddings for all 100 CVs using Cohere's FREE API.

### 4. Start the Server

```bash
npm run dev
```

Open http://localhost:3000 and start searching!

## 🧪 Test It

### Web UI
```bash
npm run dev
# Open http://localhost:3000
# Try: "mobile developer", "backend engineer", "data scientist"
```

### Command Line
```bash
npx tsx scripts/testSearch.ts
```

## 🤖 How It Works

1. **Cohere API**: Use `embed-english-v3.0` model to generate 1024-dimensional embeddings
2. **Vector Storage**: Store embeddings in JSON file (no database needed)
3. **Search**: Calculate cosine similarity between query embedding and CV embeddings
4. **Magic**: "mobile developer" matches CVs with iOS/Android/Swift because Cohere understands semantic relationships!

## 📁 Key Files

```
data/cvs/                    # 100 generated CVs in 4 languages
data/embeddings/             # Cohere embeddings for each CV
lib/embeddings.ts            # Cohere embedding service
lib/search.ts                # Vector search with cosine similarity
scripts/generateEmbeddings.ts # Generate embeddings for all CVs
scripts/testSearch.ts        # Automated tests
```

## 💰 Cost

Using Cohere's `embed-english-v3.0`:
- **Price**: FREE for 1000 API calls/month
- **For 100 CVs**: FREE!
- **Per search**: FREE (only embedding generation costs)
- **Perfect for**: Learning, prototypes, small projects

## 🎓 What This Demonstrates

- ✅ Semantic search with state-of-the-art embeddings
- ✅ Understanding skill relationships (iOS = mobile)
- ✅ High-quality vector representations
- ✅ Real-world application: talent search, resume screening
- ✅ FREE tier makes it accessible for everyone!

## 📝 Regenerate Data (Optional)

```bash
# Generate new CVs
npx tsx scripts/generateCVs.ts

# Generate embeddings (requires COHERE_API_KEY)
npx tsx scripts/generateEmbeddings.ts
```

## 🔧 Tech Stack

- **Framework**: Next.js 15
- **Language**: TypeScript
- **Embeddings**: Cohere embed-english-v3.0 (FREE tier)
- **Styling**: Tailwind CSS
- **Storage**: File-based JSON

---

**Try it now**: Search for "mobile developer" and watch Cohere's semantic understanding in action! 🚀