import { NextResponse } from 'next/server';
import { searchService } from '@/lib/search';

export async function GET() {
  try {
    const stats = await searchService.getStats();
    return NextResponse.json(stats);
  } catch (error) {
    console.error('Stats error:', error);
    return NextResponse.json(
      { error: 'Failed to get stats', details: String(error) },
      { status: 500 }
    );
  }
}