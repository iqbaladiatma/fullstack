import { json } from '@sveltejs/kit';
import { query } from '$lib/server/db';

export async function POST({ request }) {
    const payload = await request.json();
    const signature = request.headers.get('x-nowpayments-sig');

    console.log('Webhook received:', { payload, signature });

    // In a real app, you would:
    // 1. Verify the signature
    // 2. Update the order status in the database
    // 3. Trigger any post-payment actions (e.g., sending email, granting course access)

    if (payload.order_id && payload.payment_status === 'finished') {
        await query('UPDATE orders SET payment_status = ? WHERE order_number = ?', ['paid', payload.order_id]);
    }

    return json({ status: 'success' });
}
