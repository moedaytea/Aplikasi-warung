import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export async function GET() {
    try {
        // 1. Daily Analytics (Last 30 days)
        const dailyData: any = await query(`
            SELECT 
                DATE(date) as label,
                SUM(CASE WHEN type = 'income' THEN amount ELSE 0 END) as income,
                SUM(CASE WHEN type = 'expense' THEN amount ELSE 0 END) as expense
            FROM transactions
            WHERE date >= DATE_SUB(CURDATE(), INTERVAL 30 DAY)
            GROUP BY DATE(date)
            ORDER BY label ASC
        `);

        // 2. Monthly Analytics (Last 12 months)
        const monthlyData: any = await query(`
            SELECT 
                DATE_FORMAT(date, '%Y-%m') as label,
                SUM(CASE WHEN type = 'income' THEN amount ELSE 0 END) as income,
                SUM(CASE WHEN type = 'expense' THEN amount ELSE 0 END) as expense
            FROM transactions
            WHERE date >= DATE_SUB(CURDATE(), INTERVAL 12 MONTH)
            GROUP BY DATE_FORMAT(date, '%Y-%m')
            ORDER BY label ASC
        `);

        // 3. Top Selling Items
        const topItems: any = await query(`
            SELECT 
                i.name,
                SUM(t.quantity) as total_sold,
                SUM(t.amount) as revenue
            FROM transactions t
            JOIN inventory i ON t.item_id = i.id
            WHERE t.type = 'income'
            GROUP BY i.id
            ORDER BY total_sold DESC
            LIMIT 5
        `);

        return NextResponse.json({
            daily: dailyData,
            monthly: monthlyData,
            topItems: topItems
        });
    } catch (error) {
        console.error('Reports API error:', error);
        return NextResponse.json({ error: 'Failed to fetch report data' }, { status: 500 });
    }
}
