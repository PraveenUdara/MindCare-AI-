import { NextResponse } from 'next/server';

const backendUrl = process.env.BACKEND_API_BASE_URL || 'http://127.0.0.1:8000';

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ detail: 'Invalid recommendation request.' }, { status: 400 });
  }

  try {
    const response = await fetch(`${backendUrl}/recommend`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      cache: 'no-store',
    });

    const body = await response.text();
    return new NextResponse(body, {
      status: response.status,
      headers: { 'Content-Type': response.headers.get('Content-Type') ?? 'application/json' },
    });
  } catch {
    return NextResponse.json(
      { detail: 'Recommendation service is unavailable. Start the FastAPI backend on port 8000.' },
      { status: 503 },
    );
  }
}
