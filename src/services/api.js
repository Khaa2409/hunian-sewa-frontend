import { getToken, removeToken } from './token.js';

/**
 * Base URL Backend Hunify
 */
export const API_BASE_URL = (
    import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3000'
).replace(/\/+$/, '');

/**
 * Tipe konfigurasi request API
 * @typedef {Omit<RequestInit, 'body'> & {
 *   body?: FormData | Record<string, unknown> | string | null
 * }} ApiRequestOptions
 */

/**
 * Bangun error HTTP yang konsisten untuk apiRequest dan apiDownload.
 * @param {Response} response
 * @param {any} data
 * @returns {Error & { status: number, data: any }}
 */
function createResponseError(response, data) {
    if (response.status === 401) {
        removeToken();
    }

    const message =
        data?.pesan ||
        data?.message ||
        data?.error ||
        `Request gagal dengan status ${response.status}`;

    return Object.assign(new Error(message), {
        status: response.status,
        data
    });
}

/**
 * Baca body error tanpa menggagalkan pemrosesan status HTTP.
 * @param {Response} response
 * @returns {Promise<any>}
 */
async function readErrorBody(response) {
    const contentType = response.headers.get('content-type') || '';

    try {
        return contentType.includes('application/json')
            ? await response.json()
            : await response.text();
    } catch {
        return null;
    }
}

/**
 * Fungsi utama komunikasi dengan backend
 *
 * @param {string} path
 * @param {ApiRequestOptions} [options={}]
 * @returns {Promise<any>}
 */
export async function apiRequest(path, options = {}) {
    const headers = new Headers(options.headers || {});

    headers.set('Accept', 'application/json');

    // Ambil JWT dari localStorage
    const token = getToken();

    // Tambahkan Authorization jika token tersedia
    if (token && !headers.has('Authorization')) {
        headers.set('Authorization', `Bearer ${token}`);
    }

    // Periksa jenis body
    const isFormData = options.body instanceof FormData;

    const isJsonBody =
        options.body !== undefined &&
        options.body !== null &&
        typeof options.body === 'object' &&
        !isFormData;

    // Atur Content-Type
    if (isJsonBody && !headers.has('Content-Type')) {
        headers.set('Content-Type', 'application/json');
    }

    // Siapkan body
    /** @type {BodyInit | null | undefined} */
    let requestBody;

    if (options.body === undefined || options.body === null) {
        requestBody = options.body;
    } else if (
        options.body instanceof FormData ||
        typeof options.body === 'string'
    ) {
        requestBody = options.body;
    } else {
        requestBody = JSON.stringify(options.body);
    }

    // Kirim request ke backend
    const response = await fetch(`${API_BASE_URL}${path}`, {
        ...options,
        headers,
        body: requestBody
    });

    // Baca respons backend
    const contentType = response.headers.get('content-type') || '';

    const data = contentType.includes('application/json')
        ? await response.json()
        : await response.text();

    // Tangani HTTP error
    if (!response.ok) {
        throw createResponseError(response, data);
    }

    return data;
}

/**
 * Unduh berkas biner (foto/CSV) dengan autentikasi dan error handling
 * yang sama seperti apiRequest.
 *
 * @param {string} path
 * @param {ApiRequestOptions} [options={}]
 * @returns {Promise<{ blob: Blob, filename: string }>}
 */
export async function apiDownload(path, options = {}) {
    const headers = new Headers(options.headers || {});
    const token = getToken();

    if (token && !headers.has('Authorization')) {
        headers.set('Authorization', `Bearer ${token}`);
    }

    const response = await fetch(`${API_BASE_URL}${path}`, {
        ...options,
        headers
    });

    if (!response.ok) {
        throw createResponseError(response, await readErrorBody(response));
    }

    const disposition = response.headers.get('content-disposition') || '';
    // filename* (RFC 5987) lebih diutamakan daripada filename biasa.
    const encodedMatch = disposition.match(/filename\*\s*=\s*(?:UTF-8'')?"?([^";]+)"?/i);
    const plainMatch = disposition.match(/filename\s*=\s*"?([^";]+)"?/i);
    const rawName = encodedMatch?.[1] || plainMatch?.[1] || '';
    let filename = rawName;
    try {
        filename = rawName ? decodeURIComponent(rawName) : '';
    } catch {
        filename = rawName;
    }

    return {
        blob: await response.blob(),
        filename
    };
}