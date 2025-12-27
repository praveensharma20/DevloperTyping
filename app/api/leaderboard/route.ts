import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Score from '@/models/Score';
import type { Language } from '@/types';

export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const language = searchParams.get('language') as Language | null;
    const limit = parseInt(searchParams.get('limit') || '100');

    const query: any = {};
    if (language) {
      query.language = language;
    }

    const leaderboard = await Score.find(query)
      .sort({ weightedScore: -1, timestamp: -1 })
      .limit(limit)
      .lean();

    return NextResponse.json({ leaderboard });
  } catch (error) {
    console.error('Error fetching leaderboard:', error);
    return NextResponse.json(
      { error: 'Failed to fetch leaderboard' },
      { status: 500 }
    );
  }
}

