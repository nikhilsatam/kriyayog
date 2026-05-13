import { NextResponse } from 'next/server';

// Minimal API surface for v1 — placeholder endpoints for future CMS / forms
export async function GET(_req, { params }) {
  const path = (params?.path || []).join('/');
  if (!path) return NextResponse.json({ ok: true, service: 'mjkyp', message: 'Digital sanctuary API is alive.' });
  return NextResponse.json({ ok: true, path });
}

export async function POST(req, { params }) {
  const path = (params?.path || []).join('/');
  let body = {};
  try { body = await req.json(); } catch {}
  // For v1 we simply acknowledge — real submission can be wired to CMS / WhatsApp / email later.
  return NextResponse.json({ ok: true, path, received: body, note: 'Acknowledged. A sevak will be in touch.' });
}
