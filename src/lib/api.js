/**
 * I-VECTOR API Client
 * File: src/lib/api.js
 * 
 * Handles all API communication with the Colab backend
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || '/api/proxy';

/**
 * Get the stored authentication token
 */
function getToken() {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem('ivector_token');
}

/**
 * Set the authentication token
 */
export function setToken(token) {
    if (typeof window === 'undefined') return;
    if (token) {
        localStorage.setItem('ivector_token', token);
    } else {
        localStorage.removeItem('ivector_token');
    }
}

/**
 * Build headers for API requests
 */
function buildHeaders(customHeaders = {}) {
    const headers = {
        'Content-Type': 'application/json',
        ...customHeaders,
    };

    const token = getToken();
    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    return headers;
}

/**
 * Handle API response
 */
async function handleResponse(response) {
    const contentType = response.headers.get('content-type');

    if (!response.ok) {
        let errorMessage = `HTTP ${response.status}`;

        if (contentType?.includes('application/json')) {
            const errorData = await response.json();
            errorMessage = errorData.detail || errorData.message || errorMessage;
        }

        // Handle authentication errors
        if (response.status === 401) {
            setToken(null);
            // Redirect to login if in browser
            if (typeof window !== 'undefined') {
                window.location.href = '/login';
            }
        }

        throw new Error(errorMessage);
    }

    if (contentType?.includes('application/json')) {
        return response.json();
    }

    return response.text();
}

/**
 * API Client object with HTTP methods
 */
const api = {
    /**
     * GET request
     * @param {string} path - API endpoint path
     * @param {object} params - Query parameters
     */
    async get(path, params = {}) {
        const url = new URL(`${API_BASE_URL}${path}`, window.location.origin);

        Object.entries(params).forEach(([key, value]) => {
            if (value !== undefined && value !== null) {
                url.searchParams.append(key, value);
            }
        });

        const response = await fetch(url.toString(), {
            method: 'GET',
            headers: buildHeaders(),
        });

        return handleResponse(response);
    },

    /**
     * POST request
     * @param {string} path - API endpoint path
     * @param {object} data - Request body
     */
    async post(path, data = {}) {
        const response = await fetch(`${API_BASE_URL}${path}`, {
            method: 'POST',
            headers: buildHeaders(),
            body: JSON.stringify(data),
        });

        return handleResponse(response);
    },

    /**
     * PUT request
     * @param {string} path - API endpoint path
     * @param {object} data - Request body
     */
    async put(path, data = {}) {
        const response = await fetch(`${API_BASE_URL}${path}`, {
            method: 'PUT',
            headers: buildHeaders(),
            body: JSON.stringify(data),
        });

        return handleResponse(response);
    },

    /**
     * DELETE request
     * @param {string} path - API endpoint path
     */
    async delete(path) {
        const response = await fetch(`${API_BASE_URL}${path}`, {
            method: 'DELETE',
            headers: buildHeaders(),
        });

        return handleResponse(response);
    },

    /**
     * Check if user is authenticated
     */
    isAuthenticated() {
        return !!getToken();
    },

    /**
     * Clear authentication
     */
    logout() {
        setToken(null);
    },
};

export default api;
