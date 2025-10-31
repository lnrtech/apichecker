import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { url, method, headers = {}, data } = body;

    if (!url) {
      return NextResponse.json({ error: 'URL is required' }, { status: 400 });
    }

    const requestOptions: RequestInit = {
      method: method || 'GET',
      headers: headers,
      cache: 'no-store',
    };

    // Add body for non-GET requests if data is provided
    if (method !== 'GET' && method !== 'HEAD' && data) {
      requestOptions.body = typeof data === 'string' ? data : JSON.stringify(data);
    }

    const startTime = Date.now();
    const response = await fetch(url, requestOptions);
    const endTime = Date.now();
    const responseTime = endTime - startTime;

    // Read the response body as text
    const responseText = await response.text();
    
    // Try to parse as JSON, but keep as text if it fails
    let responseData;
    try {
      responseData = JSON.parse(responseText);
    } catch (e) {
      responseData = responseText;
    }

    // Create a response object with the data, status, headers, and response time
    const proxyResponse = {
      data: responseData,
      status: response.status,
      statusText: response.statusText,
      headers: Object.fromEntries(response.headers.entries()),
      responseTime,
    };

    return NextResponse.json(proxyResponse);
  } catch (error) {
    console.error('Proxy request error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'An unknown error occurred' },
      { status: 500 }
    );
  }
} 