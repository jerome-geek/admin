'use client';

import { useQuery } from '@tanstack/react-query';
import { getJson } from '../lib/ky';

type HttpBinGet = {
    url: string;
    args: Record<string, string>;
};

export function KyExample() {
    const { data, isLoading, error, refetch } = useQuery({
        queryKey: ['httpbin', 'get'],
        queryFn: () =>
            getJson<HttpBinGet>('https://httpbin.org/get', { hello: 'world' }),
    });

    if (isLoading) return <div>Loading...</div>;
    if (error) return <div>Error: {(error as Error).message}</div>;

    return (
        <div style={{ display: 'grid', gap: 12 }}>
            <div>URL: {data?.url}</div>
            <pre
                style={{
                    background: '#111',
                    color: '#eee',
                    padding: 12,
                    borderRadius: 8,
                }}
            >
                {JSON.stringify(data?.args, null, 2)}
            </pre>
            <a href="/login">Go Login</a>
            <button onClick={() => refetch()}>Refetch</button>
        </div>
    );
}
