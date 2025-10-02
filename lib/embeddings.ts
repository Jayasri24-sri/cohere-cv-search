/**
 * Cohere Embedding Service
 * Using Cohere's embed-english-v3.0 model - FREE tier available!
 */

import { CohereClient } from 'cohere-ai';

export type EmbeddingModel = 'cohere-embed-english-v3';

export interface EmbeddingResult {
  embedding: number[];
  model: EmbeddingModel;
  dimensions: number;
}

export interface CVEmbedding {
  cvId: string;
  embedding: number[];
  model: EmbeddingModel;
}

class EmbeddingService {
  private cohere: CohereClient;
  private model: string = 'embed-english-v3.0';

  constructor() {
    const apiKey = process.env.COHERE_API_KEY;

    if (!apiKey) {
      throw new Error(
        'COHERE_API_KEY is not set in environment variables. ' +
        'Please add it to your .env.local file. ' +
        'Get a free API key at: https://dashboard.cohere.com/api-keys'
      );
    }

    this.cohere = new CohereClient({
      token: apiKey,
    });
  }

  /**
   * Get embedding for text using Cohere's model
   */
  async getEmbedding(text: string, model: EmbeddingModel = 'cohere-embed-english-v3'): Promise<EmbeddingResult> {
    try {
      const response = await this.cohere.embed({
        texts: [text],
        model: this.model,
        inputType: 'search_document',
      });

      const embedding = response.embeddings[0];

      return {
        embedding,
        model,
        dimensions: embedding.length
      };
    } catch (error) {
      console.error('Cohere embedding error:', error);
      throw new Error(`Failed to generate embedding: ${error}`);
    }
  }

  /**
   * Get embeddings from multiple models (currently only Cohere)
   */
  async getMultiModelEmbeddings(text: string): Promise<EmbeddingResult[]> {
    const embedding = await this.getEmbedding(text, 'cohere-embed-english-v3');
    return [embedding];
  }

  /**
   * Calculate cosine similarity between two vectors
   */
  cosineSimilarity(a: number[], b: number[]): number {
    if (a.length !== b.length) {
      throw new Error('Vectors must have the same length');
    }

    let dotProduct = 0;
    let normA = 0;
    let normB = 0;

    for (let i = 0; i < a.length; i++) {
      dotProduct += a[i] * b[i];
      normA += a[i] * a[i];
      normB += b[i] * b[i];
    }

    const denominator = Math.sqrt(normA) * Math.sqrt(normB);

    if (denominator === 0) {
      return 0;
    }

    return dotProduct / denominator;
  }

  /**
   * Get model information
   */
  getModelInfo(model: EmbeddingModel): { name: string; description: string } {
    return {
      name: 'Cohere embed-english-v3.0',
      description: 'High-quality embeddings from Cohere. 1024 dimensions, FREE tier (1000 calls/month), excellent for semantic search.'
    };
  }
}

export const embeddingService = new EmbeddingService();