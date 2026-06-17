import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const imageUrl = searchParams.get('url');

  if (!imageUrl) {
    return new NextResponse('Missing URL parameter', { status: 400 });
  }

  try {
    // Nasz własny serwer pobiera zdjęcie, udając zwykłą przeglądarkę i podając Referer z Yupoo
    const response = await fetch(imageUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Referer': 'https://loganhere.x.yupoo.com/',
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch image from Yupoo');
    }

    const blob = await response.blob();
    const contentType = response.headers.get('content-type') || 'image/jpeg';

    return new NextResponse(blob, {
      headers: {
        'Content-Type': contentType,
        'Cache-Control': 'public, max-age=86400', // Cache na 24h, żeby nie pobierać za każdym razem
      },
    });
  } catch (error) {
    // W razie błędu zwracamy domyślne ładne zdjęcie ubrań
    return NextResponse.redirect('https://images.unsplash.com/photo-1540221652346-e5dd6b50f3e7?q=80&w=600');
  }
}