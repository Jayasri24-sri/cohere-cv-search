/**
 * Script to generate embeddings for all CVs using multiple models
 */

import fs from 'fs';
import path from 'path';
import { embeddingService, EmbeddingModel, CVEmbedding } from '../lib/embeddings';

interface CVMetadata {
  id: string;
  name: string;
  language: string;
  category: string;
}

interface EmbeddingData {
  cvId: string;
  cvName: string;
  category: string;
  language: string;
  embeddings: {
    model: EmbeddingModel;
    embedding: number[];
    dimensions: number;
  }[];
  generatedAt: string;
}

async function generateEmbeddings() {
  console.log('Loading CV metadata...\n');

  const metadataPath = path.join(process.cwd(), 'data', 'cvs', 'metadata.json');
  const metadata: CVMetadata[] = JSON.parse(fs.readFileSync(metadataPath, 'utf-8'));

  const model: EmbeddingModel = 'cohere-embed-english-v3';
  const allEmbeddings: EmbeddingData[] = [];

  console.log(`Generating embeddings for ${metadata.length} CVs using Cohere (FREE tier)...\n`);

  for (let i = 0; i < metadata.length; i++) {
    const cv = metadata[i];
    const cvPath = path.join(process.cwd(), 'data', 'cvs', `${cv.id}.txt`);
    const cvContent = fs.readFileSync(cvPath, 'utf-8');

    console.log(`[${i + 1}/${metadata.length}] Processing ${cv.id} (${cv.category})...`);

    const cvEmbeddings: EmbeddingData = {
      cvId: cv.id,
      cvName: cv.name,
      category: cv.category,
      language: cv.language,
      embeddings: [],
      generatedAt: new Date().toISOString()
    };

    // Generate embedding with Cohere
    try {
      const result = await embeddingService.getEmbedding(cvContent, model);
      cvEmbeddings.embeddings.push({
        model: result.model,
        embedding: result.embedding,
        dimensions: result.dimensions
      });

      // Add small delay to avoid rate limiting
      await new Promise(resolve => setTimeout(resolve, 100));
    } catch (error) {
      console.error(`  ⚠ Failed to generate embedding:`, error);
    }

    allEmbeddings.push(cvEmbeddings);

    if ((i + 1) % 10 === 0) {
      console.log(`  Progress: ${i + 1}/${metadata.length} CVs processed\n`);
    }
  }

  // Save embeddings
  const embeddingsPath = path.join(process.cwd(), 'data', 'embeddings', 'cv_embeddings.json');
  fs.writeFileSync(embeddingsPath, JSON.stringify(allEmbeddings, null, 2));

  // Generate summary
  console.log('\n✓ Embeddings generated successfully!');
  console.log(`\nTotal CVs processed: ${allEmbeddings.length}`);
  console.log(`Model used: ${model}`);
  console.log(`\nEmbeddings saved to: ${embeddingsPath}`);

  // Show model info
  console.log('\n--- Model Information ---');
  const info = embeddingService.getModelInfo(model);
  console.log(`\n${info.name}`);
  console.log(`  ${info.description}`);
}

generateEmbeddings().catch(console.error);