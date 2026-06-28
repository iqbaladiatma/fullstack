export async function load({ params }) {
    // Mocked tracking data
    const tracking = {
        tracking_number: params.trackingNumber,
        status: 'shipped',
        carrier: 'JNE Express',
        estimated_delivery: new Date(Date.now() + 86400000 * 2), // 2 days from now
        events: [
            {
                status: 'Shipped',
                date: new Date(Date.now() - 86400000),
                description: 'Paket telah dikirim dari gudang transit Jakarta.',
                location: 'Jakarta'
            },
            {
                status: 'Processed',
                date: new Date(Date.now() - 86400000 * 1.5),
                description: 'Paket sedang diproses di pusat sortir.',
                location: 'Jakarta'
            },
            {
                status: 'Pending',
                date: new Date(Date.now() - 86400000 * 2),
                description: 'Pesanan telah diterima dan sedang disiapkan.',
                location: 'Gudang Pusat'
            }
        ]
    };

    return {
        tracking
    };
}
