import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export async function GET() {
    try {
        const items = await query('SELECT * FROM inventory ORDER BY name ASC');
        return NextResponse.json(items);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch inventory' }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { name, sku, barcode, category, stock, purchase_price, selling_price } = body;

        const result: any = await query(
            'INSERT INTO inventory (name, sku, barcode, category, stock, purchase_price, selling_price) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [name, sku, barcode, category, stock || 0, purchase_price || 0, selling_price || 0]
        );

        return NextResponse.json({ id: result.insertId, message: 'Item added successfully' });
    } catch (error: any) {
        if (error.code === 'ER_DUP_ENTRY') {
            return NextResponse.json({ error: 'SKU already exists' }, { status: 400 });
        }
        return NextResponse.json({ error: 'Failed to add item' }, { status: 500 });
    }
}
