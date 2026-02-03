import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { getSession, encrypt } from '@/lib/auth';
import { cookies } from 'next/headers';

export async function PUT(req: Request) {
    try {
        const session = await getSession();
        if (!session) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const { name } = await req.json();
        const userId = session.user.id;

        if (!name) {
            return NextResponse.json({ error: 'Nama tidak boleh kosong' }, { status: 400 });
        }

        // Update name in database
        await query('UPDATE users SET name = ? WHERE id = ?', [name, userId]);

        // Update session cookie with new name
        const updatedUser = { ...session.user, name };
        const expires = new Date(Date.now() + 2 * 60 * 60 * 1000); // 2 hours
        const newSession = await encrypt({ user: updatedUser, expires });

        const cookieStore = await cookies();
        cookieStore.set("session", newSession, { expires, httpOnly: true });

        return NextResponse.json({ message: 'Profil berhasil diperbarui', user: updatedUser });
    } catch (error: any) {
        console.error('Update profile error:', error);
        return NextResponse.json({ error: 'Gagal memperbarui profil' }, { status: 500 });
    }
}
