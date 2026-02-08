/**
 * I-VECTOR API Proxy Route
 * File: src/app/api/proxy/[...path]/route.js
 * 
 * Forwards all requests to the Colab backend
 * This allows the frontend to call /api/proxy/* which gets forwarded to the Colab ngrok URL
 */

const COLAB_BACKEND_URL = process.env.COLAB_BACKEND_URL || 'http://localhost:8000';

/**
 * Forward request to Colab backend
 */
async function forwardRequest(request, path) {
        // Normalize URLs to prevent double slashes
    const baseUrl = COLAB_BACKEND_URL.replace(/\/$/, '');
    const endpoint = path.replace(/^\//, '');
    const url = new URL(`${baseUrl}/api/${endpoint}`);

    // Copy search params
    const searchParams = new URL(request.url).searchParams;
    searchParams.forEach((value, key) => {
        url.searchParams.append(key, value);
    });

    // Build headers - forward authorization
    const headers = new Headers();
    headers.set('Content-Type', 'application/json');

    const authHeader = request.headers.get('Authorization');
    if (authHeader) {
        headers.set('Authorization', authHeader);
    }

    // Build fetch options
    const fetchOptions = {
        method: request.method,
        headers,
    };

    // Add body for POST/PUT/PATCH requests
    if (['POST', 'PUT', 'PATCH'].includes(request.method)) {
        try {
            const body = await request.text();
            if (body) {
                fetchOptions.body = body;
            }
        } catch (e) {
            // No body
        }
    }

    try {
        const response = await fetch(url.toString(), fetchOptions);

        const responseData = await response.text();

        return new Response(responseData, {
            status: response.status,
            headers: {
                'Content-Type': response.headers.get('Content-Type') || 'application/json',
                'Access-Control-Allow-Origin': '*',
                'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
                'Access-Control-Allow-Headers': 'Content-Type, Authorization',
            },
        });
    } catch (error) {
        console.error('Proxy error:', error);
        return new Response(
            JSON.stringify({
                error: 'Backend connection failed',
                detail: 'Could not connect to the Colab backend. Make sure the notebook is running and the ngrok URL is configured.',
                originalError: error.message,
            }),
            {
                status: 503,
                headers: {
                    'Content-Type': 'application/json',
                    'Access-Control-Allow-Origin': '*',
                },
            }
        );
    }
}

// Handle all HTTP methods
export async function GET(request, { params }) {
    const path = params.path?.join('/') || '';
    return forwardRequest(request, path);
}

export async function POST(request, { params }) {
    const path = params.path?.join('/') || '';
    return forwardRequest(request, path);
}

export async function PUT(request, { params }) {
    const path = params.path?.join('/') || '';
    return forwardRequest(request, path);
}

export async function DELETE(request, { params }) {
    const path = params.path?.join('/') || '';
    return forwardRequest(request, path);
}

export async function PATCH(request, { params }) {
    const path = params.path?.join('/') || '';
    return forwardRequest(request, path);
}

// Handle CORS preflight
export async function OPTIONS(request) {
    return new Response(null, {
        status: 204,
        headers: {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, PATCH, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type, Authorization',
            'Access-Control-Max-Age': '86400',
        },
    });
}
