'use client';

import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { useState, useTransition } from 'react';
import { api } from '@/lib/ky';

type FormValues = { username: string; password: string };

export default function LoginPage() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const from = searchParams.get('from') ?? '/';
    const { register, handleSubmit, formState } = useForm<FormValues>({
        defaultValues: { username: 'test', password: '1234' },
        mode: 'onChange',
    });
    const [error, setError] = useState<string | null>(null);
    const [isPending, startTransition] = useTransition();

    return (
        <div
            style={{
                display: 'grid',
                placeItems: 'center',
                minHeight: '100dvh',
            }}
        >
            <form
                onSubmit={handleSubmit(async (values) => {
                    setError(null);
                    try {
                        const res = await api.post('api/login', {
                            json: { ...values, from },
                        });
                        if (res.ok) {
                            startTransition(() => router.replace(from));
                        } else {
                            const msg = await res.text();
                            setError(msg || 'Login failed');
                        }
                    } catch (e: any) {
                        setError(e?.message || 'Network error');
                    }
                })}
                style={{ display: 'grid', gap: 12, width: 320 }}
            >
                <h1>Login</h1>
                <input
                    placeholder="username"
                    {...register('username', { required: true })}
                />
                <input
                    placeholder="password"
                    type="password"
                    {...register('password', { required: true })}
                />
                {error && <div style={{ color: 'crimson' }}>{error}</div>}
                <button
                    disabled={isPending || !formState.isValid}
                    type="submit"
                >
                    {isPending ? 'Logging in...' : 'Login'}
                </button>
                <div style={{ fontSize: 12, opacity: 0.7 }}>
                    Try <code>test/1234</code>
                </div>
                <Link href="/">Go Home</Link>
            </form>
        </div>
    );
}
