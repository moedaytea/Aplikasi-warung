import { NextResponse } from 'next/server';
import { pool } from '@/lib/db';

export async function POST() {
    const connection = await pool.getConnection();
    try {
        await connection.beginTransaction();

        // 1. Clear existing data (optional but recommended for a clean simulation)
        await connection.execute('DELETE FROM transactions');
        await connection.execute('DELETE FROM inventory');
        await connection.execute('ALTER TABLE transactions AUTO_INCREMENT = 1');
        await connection.execute('ALTER TABLE inventory AUTO_INCREMENT = 1');

        // 2. Insert Inventory Items
        const items = [
            ['Beras Premium 5kg', 'BRS-001', '8991234560001', 'Sembako', 25, 65000, 75000],
            ['Minyak Goreng 2L', 'MNY-001', '8991234560002', 'Sembako', 18, 28000, 32000],
            ['Indomie Goreng (DUS)', 'IND-001', '8991234560003', 'Mie Instan', 10, 110000, 125000],
            ['Gula Pasir 1kg', 'GUL-001', '8991234560004', 'Sembako', 30, 14000, 16000],
            ['Telur Ayam (kg)', 'TLR-001', '8991234560005', 'Sembako', 5, 24000, 28000],
            ['Kopi Kenangan 200g', 'KOP-001', '8991234560006', 'Minuman', 40, 15000, 18000],
            ['Sabun Nuvo', 'SBN-002', '8991234560007', 'Kebutuhan Mandi', 50, 3500, 5000],
            ['Pepsi 1.5L', 'PPS-001', '8991234560008', 'Minuman', 12, 12000, 15000],
        ];

        for (const item of items) {
            await connection.execute(
                'INSERT INTO inventory (name, sku, barcode, category, stock, purchase_price, selling_price) VALUES (?, ?, ?, ?, ?, ?, ?)',
                item
            );
        }

        // 3. Get IDs for transactions
        const [inventory]: any = await connection.execute('SELECT id, name, selling_price FROM inventory');
        const itemMap = inventory.reduce((acc: any, item: any) => {
            acc[item.name] = item;
            return acc;
        }, {});

        // 4. Insert Transactions (Simulate last 14 days)
        const transactions: any[] = [];

        // Random Sales
        inventory.forEach((item: any) => {
            // Add 3-5 sales for each item
            const salesCount = Math.floor(Math.random() * 3) + 2;
            for (let i = 0; i < salesCount; i++) {
                const qty = Math.floor(Math.random() * 3) + 1;
                transactions.push(['income', item.selling_price * qty, `Penjualan ${item.name}`, item.id, qty]);
            }
        });

        // Some manual expenses
        transactions.push(['expense', 450000, 'Bayar Listrik Toko', null, 1]);
        transactions.push(['expense', 120000, 'Beli Perlengkapan Kebersihan', null, 1]);
        transactions.push(['expense', 1500000, 'Kulakan Stok Mingguan', null, 1]);
        transactions.push(['expense', 75000, 'Service Kipas Angin', null, 1]);

        for (const tx of transactions) {
            await connection.execute(
                'INSERT INTO transactions (type, amount, description, item_id, quantity, date) VALUES (?, ?, ?, ?, ?, NOW() - INTERVAL FLOOR(RAND() * 14) DAY)',
                tx
            );
        }

        await connection.commit();
        return NextResponse.json({ message: 'Simulasi data berhasil dijalankan!' });
    } catch (error: any) {
        await connection.rollback();
        console.error('Seed error:', error);
        return NextResponse.json({ error: 'Gagal menjalankan simulasi: ' + error.message }, { status: 500 });
    } finally {
        connection.release();
    }
}
