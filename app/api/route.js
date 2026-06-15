import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({ ok: true, service: 'mjkyp', message: 'Digital sanctuary API is alive.' });
}
