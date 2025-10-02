import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { embeddingService } from '@/lib/embeddings';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('cv') as File;

    if (!file) {
      return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
    }

    // Read file content
    const buffer = await file.arrayBuffer();
    const content = Buffer.from(buffer).toString('utf-8');

    // Generate a unique ID
    const timestamp = Date.now();
    const cvId = `cv_upload_${timestamp}`;
    const cvName = file.name.replace('.txt', '').replace('.pdf', '');

    // Save CV file
    const cvPath = path.join(process.cwd(), 'data', 'cvs', `${cvId}.txt`);
    fs.writeFileSync(cvPath, content);

    // Generate embeddings
    const embeddings = await embeddingService.getMultiModelEmbeddings(content);

    // Update embeddings file
    const embeddingsPath = path.join(process.cwd(), 'data', 'embeddings', 'cv_embeddings.json');
    let allEmbeddings = JSON.parse(fs.readFileSync(embeddingsPath, 'utf-8'));

    allEmbeddings.push({
      cvId,
      cvName,
      category: 'uploaded',
      language: 'unknown',
      embeddings: embeddings.map(e => ({
        model: e.model,
        embedding: e.embedding,
        dimensions: e.dimensions
      })),
      generatedAt: new Date().toISOString()
    });

    fs.writeFileSync(embeddingsPath, JSON.stringify(allEmbeddings, null, 2));

    // Update metadata file
    const metadataPath = path.join(process.cwd(), 'data', 'cvs', 'metadata.json');
    let metadata = JSON.parse(fs.readFileSync(metadataPath, 'utf-8'));

    metadata.push({
      id: cvId,
      name: cvName,
      language: 'unknown',
      category: 'uploaded'
    });

    fs.writeFileSync(metadataPath, JSON.stringify(metadata, null, 2));

    return NextResponse.json({
      success: true,
      cvId,
      message: 'CV uploaded and indexed successfully',
      fileName: file.name
    });
  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json(
      { error: 'Upload failed', details: String(error) },
      { status: 500 }
    );
  }
}