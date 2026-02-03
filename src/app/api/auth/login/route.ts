import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { login } from '@/lib/auth';
import bcrypt from 'bcryptjs';

export async function POST(req: Request) {
    try {
        const { email, password } = await req.json();

        if (!email || !password) {
            return NextResponse.json({ error: 'Email dan password wajib diisi' }, { status: 400 });
        }

        const users: any = await query('SELECT * FROM users WHERE email = ?', [email]);
        const user = users[0];

        if (!user) {
            return NextResponse.json({ error: 'Email atau password salah' }, { status: 401 });
        }

        const isPasswordMatch = await bcrypt.compare(password, user.password);

        if (!isPasswordMatch) {
            return NextResponse.json({ error: 'Email atau password salah' }, { status: 401 });
        }

        // Remove password from user object
        const { password: _, ...userWithoutPassword } = user;

        await login(userWithoutPassword);

        return NextResponse.json({ message: 'Login berhasil', user: userWithoutPassword });
    } catch (error: any) {
        console.error('Login error:', error);
        return NextResponse.json({ error: 'Terjadi kesalahan sistem' }, { status: 500 });
    }
}
