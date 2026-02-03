import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export async function PUT(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const body = await req.json();
        const { name, sku, barcode, category, stock, purchase_price, selling_price } = body;

        await query(
            'UPDATE inventory SET name = ?, sku = ?, barcode = ?, category = ?, stock = ?, purchase_price = ?, selling_price = ? WHERE id = ?',
            [name, sku, barcode, category, stock, purchase_price, selling_price, id]
        );

        return NextResponse.json({ message: 'Item updated successfully' });
    } catch (error: any) {
        if (error.code === 'ER_DUP_ENTRY') {
            return NextResponse.json({ error: 'SKU already exists' }, { status: 400 });
        }
        return NextResponse.json({ error: 'Failed to update item' }, { status: 500 });
    }
}

export async function DELETE(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        await query('DELETE FROM inventory WHERE id = ?', [id]);
        return NextResponse.json({ message: 'Item deleted successfully' });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to delete item' }, { status: 500 });
    }
}
