import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export async function GET() {
    try {
        // 1. Total Inventory Count
        const [invCount]: any = await query('SELECT COUNT(*) as count FROM inventory');
        const [lowStock]: any = await query('SELECT COUNT(*) as count FROM inventory WHERE stock < 5');

        // 2. Monthly Income
        const [monthlyIncome]: any = await query(`
      SELECT SUM(amount) as total 
      FROM transactions 
      WHERE type = 'income' AND MONTH(date) = MONTH(CURRENT_DATE()) AND YEAR(date) = YEAR(CURRENT_DATE())
    `);

        // 3. Monthly Expense
        const [monthlyExpense]: any = await query(`
      SELECT SUM(amount) as total 
      FROM transactions 
      WHERE type = 'expense' AND MONTH(date) = MONTH(CURRENT_DATE()) AND YEAR(date) = YEAR(CURRENT_DATE())
    `);

        // 4. Recent Activities
        const recentActivities = await query(`
      SELECT t.*, i.name as item_name 
      FROM transactions t 
      LEFT JOIN inventory i ON t.item_id = i.id 
      ORDER BY t.date DESC 
      LIMIT 5
    `);

        // 5. Low Stock Items
        const lowStockItems = await query(`
      SELECT name, stock, 10 as \`limit\` 
      FROM inventory 
      WHERE stock < 10 
      ORDER BY stock ASC 
      LIMIT 3
    `);

        return NextResponse.json({
            stats: {
                totalInventory: invCount?.count || 0,
                lowStockCount: lowStock?.count || 0,
                income: monthlyIncome?.total || 0,
                expense: monthlyExpense?.total || 0,
                profit: (monthlyIncome?.total || 0) - (monthlyExpense?.total || 0)
            },
            recentActivities,
            lowStockItems
        });
    } catch (error) {
        console.error('Dashboard API Error:', error);
        return NextResponse.json({ error: 'Failed to fetch dashboard stats' }, { status: 500 });
    }
}
