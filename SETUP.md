# CV Search with File Upload - Setup Guide

## How Semantic Search Works for Indirect Information

### The Problem
You search for **"frontend developer"** but CVs contain **React, Vue, Angular, TypeScript** - no exact "frontend" match.

Traditional keyword search: ❌ No results

### The Solution: Semantic Vector Search with Cloudflare Vectorize

**Upload Flow:**
```
CV File (PDF/DOCX)
    ↓
Text Extraction (pdf-parse/mammoth)
    ↓
OpenAI text-embedding-3-small (1536 dimensions)
    ↓
Store in Cloudflare Vectorize
```

**Search Flow:**
```
Query: "frontend developer"
    ↓
Convert to embedding
    ↓
Vectorize cosine similarity search
    ↓
Returns CVs with React, Vue, Angular ✅
```

## Architecture

- **Cloudflare Vectorize**: Stores embeddings (1536-dim vectors)
- **Cloudflare KV**: Stores CV metadata and extracted text
- **Cloudflare R2**: Stores original files (PDF/DOCX/TXT)
- **OpenAI API**: Generates embeddings
- **Next.js**: Frontend UI

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Create Cloudflare Resources

**Vectorize Index:**
```bash
npx wrangler vectorize create cv-embeddings --dimensions=1536 --metric=cosine
```

**KV Namespace:**
```bash
npx wrangler kv:namespace create CV_STORAGE
npx wrangler kv:namespace create CV_STORAGE --preview
```

**R2 Bucket:**
```bash
npx wrangler r2 bucket create cv-files
```

### 3. Update wrangler.toml

Replace the placeholder IDs with your actual IDs from the commands above:

```toml
[[kv_namespaces]]
binding = "CV_STORAGE"
id = "YOUR_KV_ID_HERE"
preview_id = "YOUR_PREVIEW_KV_ID_HERE"

[[r2_buckets]]
binding = "CV_FILES"
bucket_name = "cv-files"
preview_bucket_name = "cv-files"
```

### 4. Set OpenAI API Key

Edit `.dev.vars`:
```
OPENAI_API_KEY=sk-your-actual-openai-key
```

### 5. Run the Application

**Terminal 1 - Backend (Cloudflare Worker):**
```bash
npx wrangler dev
```

**Terminal 2 - Frontend (Next.js):**
```bash
npm run dev
```

Visit: http://localhost:3000

## Usage Example

### Step 1: Upload CVs
- Drag & drop or click to upload PDF/DOCX/TXT files
- Multiple files supported
- System extracts text automatically

### Step 2: Search with Natural Language
**Query:** "frontend developer"

**Results:**
- ✅ Sarah_Johnson_CV.pdf (React, TypeScript - 94.2% match)
- ✅ Alex_Chen_Resume.docx (Vue, JavaScript - 89.7% match)
- ✅ Maria_Garcia_CV.pdf (Angular, RxJS - 87.1% match)

**Query:** "mobile developer"

**Results:**
- ✅ John_Doe_CV.pdf (iOS, Swift, UIKit - 96.5% match)
- ✅ Emma_Wilson_Resume.pdf (Android, Kotlin - 93.8% match)
- ✅ David_Lee_CV.pdf (React Native, Flutter - 91.2% match)

## How Semantic Search Handles Indirect Information

### Example 1: Mobile Developer
- **Query:** "mobile developer"
- **CV Text:** "5 years iOS development with Swift, UIKit, and SwiftUI. Published 10+ apps."
- **How it works:** Embeddings understand Swift → iOS → Mobile
- **Match:** 96.5% ✅

### Example 2: Backend Engineer
- **Query:** "backend engineer"
- **CV Text:** "Expert in Node.js, Express, PostgreSQL, Redis, Docker"
- **How it works:** Embeddings connect Node.js → Server-side → Backend
- **Match:** 94.1% ✅

### Example 3: Machine Learning
- **Query:** "machine learning expert"
- **CV Text:** "PhD in AI, TensorFlow, PyTorch, Computer Vision, NLP"
- **How it works:** Embeddings know TensorFlow → ML → AI
- **Match:** 97.3% ✅

## API Endpoints

### POST /api/upload
Upload CV file (PDF/DOCX/TXT)
```bash
curl -X POST http://localhost:8787/api/upload \
  -F "file=@john_doe_cv.pdf"
```

Response:
```json
{
  "success": true,
  "id": "uuid",
  "fileName": "john_doe_cv.pdf",
  "extractedLength": 2847,
  "preview": "Senior iOS Developer with 5 years..."
}
```

### POST /api/search
Search CVs with natural language
```bash
curl -X POST http://localhost:8787/api/search \
  -H "Content-Type: application/json" \
  -d '{"query": "frontend developer", "topK": 5}'
```

Response:
```json
{
  "results": [
    {
      "id": "uuid",
      "score": 0.942,
      "fileName": "sarah_johnson_cv.pdf",
      "fileType": "application/pdf",
      "textPreview": "React developer with 7 years...",
      "extractedText": "Full CV text..."
    }
  ]
}
```

### GET /api/cv/{id}
Get full CV details
```bash
curl http://localhost:8787/api/cv/{uuid}
```

## Deploy to Production

### 1. Deploy Cloudflare Worker
```bash
# Set OpenAI API key
npx wrangler secret put OPENAI_API_KEY

# Deploy worker
npx wrangler deploy
```

### 2. Update Environment Variables
In `.env.local`:
```
NEXT_PUBLIC_WORKER_URL=https://cvsearch.YOUR_SUBDOMAIN.workers.dev
```

### 3. Deploy Next.js
Deploy to Vercel, Netlify, or Cloudflare Pages

## Technology Stack

| Component | Technology | Purpose |
|-----------|-----------|---------|
| Vector DB | Cloudflare Vectorize | Store embeddings |
| Storage | Cloudflare KV | Store CV metadata |
| Files | Cloudflare R2 | Store original files |
| Embeddings | OpenAI text-embedding-3-small | Generate vectors |
| PDF Parser | pdf-parse | Extract PDF text |
| DOCX Parser | mammoth | Extract DOCX text |
| Frontend | Next.js 15 + React 19 | UI |
| Backend | Cloudflare Workers | API |

## Why Semantic Search Works

**Traditional Search (Keywords):**
- Query: "mobile" → Looks for exact word "mobile"
- CV has: "iOS", "Swift" → No match ❌

**Semantic Search (Vectors):**
- Query: "mobile" → Embedding: [0.2, 0.8, 0.3, ...]
- CV has: "iOS, Swift" → Embedding: [0.19, 0.82, 0.29, ...]
- Cosine similarity: 96.5% → Match! ✅

The embedding model learns that:
- iOS, Android, Swift, Kotlin → relate to "mobile"
- React, Vue, Angular → relate to "frontend"
- Node.js, Python, Java → relate to "backend"
- TensorFlow, PyTorch → relate to "machine learning"

## Troubleshooting

**Issue:** Upload fails with "Could not extract text"
- Solution: Ensure PDF/DOCX is not scanned image. Use OCR first.

**Issue:** Search returns no results
- Solution: Upload some CVs first. Vectorize needs data.

**Issue:** Worker errors about missing bindings
- Solution: Update wrangler.toml with correct KV/R2 IDs

**Issue:** CORS errors
- Solution: Ensure worker URL matches NEXT_PUBLIC_WORKER_URL