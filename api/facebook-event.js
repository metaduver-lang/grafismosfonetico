
export default async function handler(request, response) {
    // Allow simple CORS just in case, though same-origin is expected
    response.setHeader('Access-Control-Allow-Origin', '*');
    response.setHeader('Access-Control-Allow-Methods', 'POST');

    if (request.method === 'OPTIONS') {
        return response.status(200).end();
    }

    if (request.method !== 'POST') {
        return response.status(405).json({ error: 'Method Not Allowed' });
    }

    try {
        const { eventName, eventId, eventSourceUrl, fbp, fbc, userData, customData } = request.body;

        // Hardcoded Pixel ID from the user's index.html
        const pixelId = '856688817284368';

        // Access Token should be in environment variables for security
        // In Vercel dashboard: Settings > Environment Variables > FB_ACCESS_TOKEN
        const accessToken = process.env.FB_ACCESS_TOKEN;

        if (!accessToken) {
            console.warn('Facebook Access Token is missing in environment variables (FB_ACCESS_TOKEN).');
            // Return success to the client so functionality doesn't appear broken, 
            // but CAPI won't work until configured.
            return response.status(200).json({ status: 'ignored', message: 'Missing Server Configuration' });
        }

        // Construct the user_data object
        // We try to use what's passed from client (cookies), plus IP/Agent from request
        const finalUserData = {
            client_user_agent: request.headers['user-agent'],
            client_ip_address: request.headers['x-forwarded-for'] || request.socket.remoteAddress,
            fbp: fbp,
            fbc: fbc,
            ...userData // Merge any other explicit user data (email hash, etc)
        };

        const payload = {
            data: [
                {
                    event_name: eventName,
                    event_time: Math.floor(Date.now() / 1000),
                    event_id: eventId,
                    event_source_url: eventSourceUrl,
                    action_source: 'website',
                    user_data: finalUserData,
                    custom_data: customData
                }
            ]
        };

        // Send to Facebook Graph API
        const fbResponse = await fetch(`https://graph.facebook.com/v19.0/${pixelId}/events?access_token=${accessToken}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload),
        });

        const fbData = await fbResponse.json();

        if (!fbResponse.ok) {
            console.error('Facebook API Error:', fbData);
            return response.status(fbResponse.status).json(fbData);
        }

        return response.status(200).json(fbData);

    } catch (error) {
        console.error('Server Function Error:', error);
        return response.status(500).json({ error: 'Internal Server Error', details: error.message });
    }
}
