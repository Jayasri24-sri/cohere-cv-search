/**
 * Vector search service for CV matching
 */

import fs from 'fs';
import path from 'path';
import { embeddingService, EmbeddingModel } from './embeddings';

export interface SearchResult {
  cvId: string;
  cvName: string;
  category: string;
  language: string;
  score: number;
  cvContent: string;
}

export interface ModelSearchResults {
  model: EmbeddingModel;
  modelInfo: { name: string; description: string };
  results: SearchResult[];
  queryTime: number;
}

interface CVEmbeddingData {
  cvId: string;
  cvName: string;
  category: string;
  language: string;
  embeddings: {
    model: EmbeddingModel;
    embedding: number[];
    dimensions: number;
  }[];
}

class SearchService {
  private embeddings: CVEmbeddingData[] | null = null;

  /**
   * Load embeddings from file
   */
  async loadEmbeddings(): Promise<void> {
    const embeddingsPath = path.join(process.cwd(), 'data', 'embeddings', 'cv_embeddings.json');
    const data = fs.readFileSync(embeddingsPath, 'utf-8');
    this.embeddings = JSON.parse(data);
  }

  /**
   * Search CVs using Cohere embeddings
   */
  async search(query: string, topK: number = 5): Promise<SearchResult[]> {
    if (!this.embeddings) {
      await this.loadEmbeddings();
    }

    // Get query embedding
    const queryEmbedding = await embeddingService.getEmbedding(query);

    // Calculate similarities
    const results: SearchResult[] = [];

    for (const cvData of this.embeddings!) {
      // Get the Cohere embedding (should be the only one or first one)
      const cvEmbedding = cvData.embeddings[0];

      if (!cvEmbedding) {
        continue;
      }

      const similarity = embeddingService.cosineSimilarity(
        queryEmbedding.embedding,
        cvEmbedding.embedding
      );

      // Load CV content
      const cvPath = path.join(process.cwd(), 'data', 'cvs', `${cvData.cvId}.txt`);
      const cvContent = fs.readFileSync(cvPath, 'utf-8');

      results.push({
        cvId: cvData.cvId,
        cvName: cvData.cvName,
        category: cvData.category,
        language: cvData.language,
        score: similarity,
        cvContent
      });
    }

    // Sort by similarity score (descending) and return top K
    results.sort((a, b) => b.score - a.score);

    return results.slice(0, topK);
  }

  /**
   * Search using Cohere model (returns array for backward compatibility)
   */
  async searchAllModels(query: string, topK: number = 5): Promise<ModelSearchResults[]> {
    if (!this.embeddings) {
      await this.loadEmbeddings();
    }

    const startTime = Date.now();
    const results = await this.search(query, topK);
    const queryTime = Date.now() - startTime;

    const model: EmbeddingModel = 'cohere-embed-english-v3';

    return [{
      model,
      modelInfo: embeddingService.getModelInfo(model),
      results,
      queryTime
    }];
  }

  /**
   * Get statistics about the embeddings
   */
  async getStats(): Promise<{
    totalCVs: number;
    categories: Record<string, number>;
    languages: Record<string, number>;
  }> {
    if (!this.embeddings) {
      await this.loadEmbeddings();
    }

    const categories: Record<string, number> = {};
    const languages: Record<string, number> = {};

    this.embeddings!.forEach(cv => {
      categories[cv.category] = (categories[cv.category] || 0) + 1;
      languages[cv.language] = (languages[cv.language] || 0) + 1;
    });

    return {
      totalCVs: this.embeddings!.length,
      categories,
      languages
    };
  }
}

export const searchService = new SearchService();