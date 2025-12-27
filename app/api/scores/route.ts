import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import connectDB from '@/lib/mongodb';
import Score from '@/models/Score';
import User from '@/models/User';
import type { Language } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { wpm, accuracy, language } = body;

    if (!wpm || !accuracy || !language) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    if (accuracy < 70) {
      return NextResponse.json(
        { error: 'Minimum 70% accuracy required' },
        { status: 400 }
      );
    }

    await connectDB();

    let user = await User.findOne({ email: session.user.email });
    if (!user) {
      user = await User.create({
        email: session.user.email!,
        name: session.user.name!,
        image: session.user.image,
      });
    }

    const weightedScore = wpm * (accuracy / 100);

    const score = await Score.create({
      userId: user._id.toString(),
      userName: user.name,
      userImage: user.image,
      wpm,
      accuracy,
      language: language as Language,
      weightedScore,
    });

    return NextResponse.json({ success: true, score }, { status: 201 });
  } catch (error) {
    console.error('Error saving score:', error);
    return NextResponse.json(
      { error: 'Failed to save score' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();

    const user = await User.findOne({ email: session.user.email });
    if (!user) {
      return NextResponse.json({ scores: [] });
    }

    const { searchParams } = new URL(request.url);
    const language = searchParams.get('language');

    const query: any = { userId: user._id.toString() };
    if (language) {
      query.language = language;
    }

    const scores = await Score.find(query)
      .sort({ timestamp: -1 })
      .limit(100)
      .lean();

    return NextResponse.json({ scores });
  } catch (error) {
    console.error('Error fetching scores:', error);
    return NextResponse.json(
      { error: 'Failed to fetch scores' },
      { status: 500 }
    );
  }
}

