import { NextResponse } from 'next/server';

// Your IndexNow key
const INDEXNOW_KEY = '4689f25e1f78445ea6a009f14810e518';
const SITE_HOST = 'https://quillabel.app';
const KEY_LOCATION = `${SITE_HOST}/${INDEXNOW_KEY}.txt`;

export async function POST(request: Request) {
  try {
    const { url } = await request.json();

    if (!url) {
      return NextResponse.json({ error: 'Missing url parameter' }, { status: 400 });
    }

    // Validate URL belongs to our domain
    if (!url.startsWith(SITE_HOST)) {
      return NextResponse.json({ error: 'Invalid URL' }, { status: 400 });
    }

    const response = await fetch('https://api.indexnow.org/IndexNow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        host: 'quillabel.app',
        key: INDEXNOW_KEY,
        keyLocation: KEY_LOCATION,
        urlList: [url],
      }),
    });

    if (response.ok) {
      return NextResponse.json({
        success: true,
        message: 'URL submitted to IndexNow',
        submittedUrl: url,
      });
    } else {
      const text = await response.text();
      console.error('IndexNow error:', response.status, text);
      return NextResponse.json(
        { error: `IndexNow API returned ${response.status}` },
        { status: response.status }
      );
    }
  } catch (error) {
    console.error('IndexNow submission failed:', error);
    return NextResponse.json(
      { error: 'Failed to submit URL to IndexNow' },
      { status: 500 }
    );
  }
}

// GET endpoint for testing
export async function GET() {
  return NextResponse.json({
    status: 'IndexNow endpoint is active',
    key: `${INDEXNOW_KEY.substring(0, 8)}...`,
    keyLocation: KEY_LOCATION,
  });
}