import { NextResponse } from 'next/server';
import { query, pool } from '@/lib/db';

export async function GET() {
    try {
        const transactions = await query(`
      SELECT t.*, i.name as item_name 
      FROM transactions t 
      LEFT JOIN inventory i ON t.item_id = i.id 
      ORDER BY t.date DESC
    `);
        return NextResponse.json(transactions);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch transactions' }, { status: 500 });
    }
}

export async function POST(req: Request) {
    const connection = await pool.getConnection();
    try {
        const body = await req.json();
        const { type, amount, description, item_id, quantity } = body;

        await connection.beginTransaction();

        // 1. Insert transaction
        const [result]: any = await connection.execute(
            'INSERT INTO transactions (type, amount, description, item_id, quantity) VALUES (?, ?, ?, ?, ?)',
            [type, amount, description, item_id || null, quantity || 1]
        );

        // 2. If it's a sale (income) and involves an item, update inventory stock
        if (type === 'income' && item_id) {
            await connection.execute(
                'UPDATE inventory SET stock = stock - ? WHERE id = ?',
                [quantity || 1, item_id]
            );
        }
        // If it's a purchase (expense) and involves an item, update inventory stock
        else if (type === 'expense' && item_id) {
            await connection.execute(
                'UPDATE inventory SET stock = stock + ? WHERE id = ?',
                [quantity || 1, item_id]
            );
        }

        await connection.commit();
        return NextResponse.json({ id: result.insertId, message: 'Transaction recorded successfully' });
    } catch (error) {
        await connection.rollback();
        console.error('Transaction error:', error);
        return NextResponse.json({ error: 'Failed to record transaction' }, { status: 500 });
    } finally {
        connection.release();
    }
}
