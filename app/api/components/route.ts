import { NextResponse } from 'next/server';
import { scanComponents } from '@/lib/component-scanner';

export async function GET() {
  try {
    const components = scanComponents();
    return NextResponse.json({ components });
  } catch (error) {
    console.error('Error scanning components:', error);
    return NextResponse.json(
      { error: 'Failed to scan components' },
      { status: 500 }
    );
  }
}
