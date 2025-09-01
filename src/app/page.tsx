import { KyExample } from '../components/KyExample';
import styles from './page.module.css';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export default function Home() {
    const cookieStore = cookies();
    if (!cookieStore.has('auth')) {
        redirect('/login');
    }
    return (
        <div className={styles.page}>
            <main className={styles.main}>
                <KyExample />
            </main>
        </div>
    );
}
