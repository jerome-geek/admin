import ky from 'ky';

export const api = ky.create({
    prefixUrl: process.env.NEXT_PUBLIC_API_BASE_URL,
    hooks: {
        beforeRequest: [
            (request) => {
                const token =
                    typeof window !== 'undefined'
                        ? localStorage.getItem('token')
                        : null;
                if (token) {
                    request.headers.set('Authorization', `Bearer ${token}`);
                }
            },
        ],
        afterResponse: [
            async (_request, _options, response) => {
                if (!response.ok) return;
                return response;
            },
        ],
    },
});

export async function getJson<T>(
    url: string,
    searchParams?: Record<string, unknown>
) {
    return api.get(url, { searchParams }).json<T>();
}

export async function postJson<T>(
    url: string,
    json?: unknown,
    searchParams?: Record<string, unknown>
) {
    return api.post(url, { json, searchParams }).json<T>();
}
