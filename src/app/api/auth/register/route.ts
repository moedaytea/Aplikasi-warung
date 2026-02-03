import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import bcrypt from 'bcryptjs';

export async function POST(req: Request) {
    try {
        const { name, email, password } = await req.json();

        if (!name || !email || !password) {
            return NextResponse.json({ error: 'Semua field wajib diisi' }, { status: 400 });
        }

        // Check if email already exists
        const existingUsers: any = await query('SELECT id FROM users WHERE email = ?', [email]);
        if (existingUsers.length > 0) {
            return NextResponse.json({ error: 'Email sudah terdaftar' }, { status: 400 });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await query(
            'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
            [name, email, hashedPassword]
        );

        return NextResponse.json({ message: 'Registrasi berhasil. Silakan login.' });
    } catch (error: any) {
        console.error('Registration error:', error);
        return NextResponse.json({ error: 'Gagal melakukan registrasi' }, { status: 500 });
    }
}
