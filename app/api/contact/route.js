import { NextResponse } from 'next/server';

export async function POST(req) {
  let body = {};
  try { body = await req.json(); } catch {}
  return NextResponse.json({ ok: true, received: body, note: 'Acknowledged. A sevak will be in touch.' });
}
